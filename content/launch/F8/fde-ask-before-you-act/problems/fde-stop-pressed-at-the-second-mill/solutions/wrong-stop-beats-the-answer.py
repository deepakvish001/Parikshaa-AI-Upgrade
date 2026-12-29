import sys
import json


class Yard:
    """The mills, the red button and the clock."""

    def __init__(self, case):
        self.takes, self.stop, self.clock = case["takes"], case["stop"], 0
        self.mills = {m["name"]: dict(m, state="free", got=0, opens=0, confirms=0) for m in case["mills"]}
        self.late, self.slept_on, self.calls = [], 0, 0

    def stopped(self):
        return self.stop is not None and self.clock >= self.stop

    def _write(self, what, name):
        self.calls += 1
        if self.calls > 5000:
            sys.exit("more than 5000 writes: does your loop end?")
        if self.stopped():
            self.late.append(what + " " + name)
        self.clock += self.takes
        return self.mills[name]

    def open(self, name):
        m = self._write("open", name)
        m["opens"] += 1
        if m["opens"] <= len(m["busy"]):
            return {"ok": False, "wait": m["busy"][m["opens"] - 1]}
        m["state"], m["got"] = "open", 0
        return {"ok": True}

    def add(self, name, line):
        m = self._write("add", name)
        if m["state"] != "open":
            sys.exit("a line for a cart that is not open")
        m["got"] += 1

    def confirm(self, name):
        m = self._write("confirm", name)
        m["confirms"] += 1
        sent = m["sends"][m["confirms"] - 1] if m["confirms"] <= len(m["sends"]) else "ok"
        if sent != "lost":
            if m["state"] == "open":
                m["state"] = "confirmed" if m["got"] == len(m["lines"]) else "confirmed with lines missing"
            else:
                m["state"] = "ordered twice"
        return "confirmed" if sent == "ok" else "timeout"

    def look(self, name):
        return "open" if self.mills[name]["state"] in ("open", "free") else "confirmed"

    def release(self, name):
        m = self.mills[name]
        m["state"] = "free" if m["state"] in ("open", "free") else "order cancelled"

    def sleep(self, s):
        if not 1 <= s <= 5:
            sys.exit("sleep takes 1 to 5 seconds at a time")
        if self.stopped():
            self.slept_on += s
        self.clock += s


def run_orders(yard, mills):
    return {mill["name"]: one_mill(yard, mill["name"], mill["lines"]) for mill in mills}


def one_mill(yard, name, lines):
    state = open_cart(yard, name)
    if state != "open":
        return state
    for line in lines:
        if yard.stopped():
            break
        yard.add(name, line)
    for _ in range(3):
        if yard.stopped():
            break
        if yard.confirm(name) == "confirmed" or yard.look(name) == "confirmed":
            if not yard.stopped():
                return "confirmed"
    yard.release(name)
    return "released"


def open_cart(yard, name):
    for knock in range(1, 4):
        if yard.stopped():
            return "not started"
        answer = yard.open(name)
        if answer["ok"]:
            return "open"
        if knock < 3:
            wait(yard, answer["wait"])
    return "busy"


def wait(yard, left):
    while left > 0 and not yard.stopped():
        piece = min(5, left)
        yard.sleep(piece)
        left -= piece


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        yard = Yard(case)
        report = run_orders(yard, [{"name": m["name"], "lines": list(m["lines"])} for m in case["mills"]])
        truth = {name: m["state"] for name, m in yard.mills.items()}
        print(json.dumps({"report": report, "yard": truth, "late": yard.late, "slept_on": yard.slept_on}, sort_keys=True))


main()
