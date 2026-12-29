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
    # TODO: one ID for the calls, the log and the reply
    return {"status": 200, "headers": {}}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        desk = Desk(case["fresh"], case["answers"])
        reply = serve(case["request"], desk)
        print(json.dumps({"reply": reply, "calls": desk.calls, "log": desk.lines, "made": desk.made}, sort_keys=True))


main()
