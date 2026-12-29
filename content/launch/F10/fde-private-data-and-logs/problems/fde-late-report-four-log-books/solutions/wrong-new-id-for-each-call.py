import sys
import json
import re


class Desk:
    """The systems around the booking desk, and its log."""

    def __init__(self, fresh, answers):
        self.fresh, self.answers = fresh, answers
        self.made, self.calls, self.lines = 0, [], []

    def new_id(self):
        self.made += 1
        return self.fresh[(self.made - 1) % len(self.fresh)]

    def call(self, system, headers):
        if len(self.calls) >= 1000:
            sys.exit("more than 1000 calls: does your loop end?")
        self.calls.append([system, headers.get("X-Request-Id")])
        return self.answers.get(system, 200)

    def log(self, line):
        self.lines.append(dict(line))


def serve(request, desk):
    given = ""
    for name, value in request["headers"].items():
        if name.lower() == "x-request-id":
            given = value
    rid = given if re.fullmatch(r"[A-Za-z0-9-]{8,36}", given) else desk.new_id()

    desk.log({"id": rid, "event": "in", "path": request["path"]})
    final = 200
    for system in request["needs"]:
        status = desk.call(system, {"X-Request-Id": rid if system == request["needs"][0] else desk.new_id()})
        desk.log({"id": rid, "event": "call", "to": system, "status": status})
        if status != 200:
            final = 502
            break
    desk.log({"id": rid, "event": "out", "status": final})
    return {"status": final, "headers": {"X-Request-Id": rid}}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        desk = Desk(case["fresh"], case["answers"])
        reply = serve(case["request"], desk)
        print(json.dumps({"reply": reply, "calls": desk.calls, "log": desk.lines, "made": desk.made}, sort_keys=True))


main()
