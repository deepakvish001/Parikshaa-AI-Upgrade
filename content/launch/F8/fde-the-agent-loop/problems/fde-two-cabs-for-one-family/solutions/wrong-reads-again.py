import sys
import json


class Crash(BaseException):
    pass


class Journal:
    """Lines that stay when the program ends."""

    def __init__(self):
        self.lines = []

    def add(self, entry):
        self.lines.append(json.dumps(entry))

    def entries(self):
        return [json.loads(x) for x in self.lines]


class Desk:
    """The suppliers and their books."""

    def __init__(self, kinds, crashes):
        self.kinds, self.calls, self.reads, self.booked, self.by_ref = kinds, 0, 0, [], {}
        self.crashes = {(c["call"], c["when"]) for c in crashes}

    def kind(self, tool):
        return self.kinds[tool]

    def do(self, tool, args, ref):
        self.calls += 1
        if self.calls > 1000:
            sys.exit("more than 1000 calls: does your loop end?")
        if (self.calls, "before") in self.crashes:
            raise Crash
        kind = self.kinds[tool]
        if kind == "read":
            self.reads += 1
            result = {"price": 1000 + self.reads}
        elif kind == "key" and (tool, ref) in self.by_ref:
            result = self.by_ref[tool, ref]
        else:
            self.booked.append({"tool": tool, "args": args})
            result = {"code": "C-%d" % len(self.booked)}
            self.by_ref.setdefault((tool, ref), result)
        if (self.calls, "after") in self.crashes:
            raise Crash
        return dict(result)

    def find(self, tool, ref):
        if self.kinds[tool] != "find":
            sys.exit("this supplier has no find")
        return self.by_ref.get((tool, ref))


def run_steps(steps, journal, desk):
    begun, results = set(), {}
    for entry in journal.entries():
        if "price" in entry.get("result", {}):
            begun.add(entry["step"])
        elif "result" in entry:
            results[entry["step"]] = entry["result"]
        else:
            begun.add(entry["step"])
    out = []
    for i, step in enumerate(steps):
        tool, ref = step["tool"], f"step-{i}"
        if i not in results:
            result = None
            if i in begun:
                if desk.kind(tool) == "blind":
                    out.append({"unsure": True})
                    continue
                if desk.kind(tool) == "find":
                    result = desk.find(tool, ref)
            else:
                journal.add({"step": i})
            if result is None:
                result = desk.do(tool, step["args"], ref)
            journal.add({"step": i, "result": result})
            results[i] = result
        out.append({"result": results[i]})
    return out


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        journal, desk, starts = Journal(), Desk(case["kinds"], case["crashes"]), 0
        while True:
            starts += 1
            try:
                returned = run_steps(case["steps"], journal, desk)
                break
            except Crash:
                pass
        print(json.dumps({"returned": returned, "booked": desk.booked, "reads": desk.reads, "starts": starts}, sort_keys=True))


main()
