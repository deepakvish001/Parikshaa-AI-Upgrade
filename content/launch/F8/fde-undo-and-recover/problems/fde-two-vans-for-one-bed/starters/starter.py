import json


class Desk:
    """The rental's systems: every call that arrives here really happens."""

    def __init__(self, refuse):
        self.refuse, self.calls = refuse, []

    def call(self, tool, args):
        self.calls.append([tool, dict(args)])
        if len(self.calls) in self.refuse:
            return {"ok": False, "why": "not now"}
        return {"ok": True, "ref": "D-" + str(len(self.calls))}


def do_once(book, desk, cards, request, call):
    # TODO: is this thing done already?
    return desk.call(call["tool"], call["args"])


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        desk, disk, answers = Desk(case["refuse"]), "{}", []
        for c in case["calls"]:
            book = json.loads(disk)
            call = {"id": c["id"], "tool": c["tool"], "args": c["args"]}
            answers.append(do_once(book, desk, case["cards"], c["request"], call))
            disk = json.dumps(book)
        print(json.dumps({"answers": answers, "desk": desk.calls}, sort_keys=True))


main()
