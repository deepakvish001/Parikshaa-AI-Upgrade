import sys
import json


class PowerCut(BaseException):
    pass


class Computer:
    """The archive's computer: the power can go off in any call, and only the disk stays."""

    def __init__(self, pages):
        self.pages, self.file, self.note, self.asked = pages, [], "null", 0
        self.start(None)

    def start(self, cut):
        self.cut, self.done = cut, {}

    def goes_off(self, call):
        self.done[call] = self.done.get(call, 0) + 1
        if self.done[call] > 2000:
            sys.exit("more than 2000 times %s in one run: does your loop end?" % call)
        return self.cut is not None and self.cut["in"] == call and self.cut["nth"] == self.done[call]

    def page(self, cursor):
        self.asked += 1
        if self.goes_off("page"):
            raise PowerCut
        at = 0 if cursor is None else int(cursor[1:])
        return {"rows": self.pages[at], "next": "p%d" % (at + 1) if at + 1 < len(self.pages) else None}

    def append(self, rows):
        off = self.goes_off("append")
        self.file += rows[:self.cut["wrote"]] if off else rows
        if off:
            raise PowerCut

    def keep(self, n):
        if self.goes_off("keep"):
            raise PowerCut
        del self.file[n:]

    def save(self, note):
        if self.goes_off("save"):
            raise PowerCut
        self.note = json.dumps(note)

    def load(self):
        if self.goes_off("load"):
            raise PowerCut
        return json.loads(self.note)


def run_export(client, disk):
    note = disk.load() or {"cursor": None, "rows": 0, "finished": False}
    if note["finished"]:
        return
    disk.keep(note["rows"])
    cursor, count = note["cursor"], note["rows"]
    while True:
        answer = client.page(cursor)
        disk.append(answer["rows"])
        count += len(answer["rows"])
        cursor = answer["next"]
        disk.save({"cursor": cursor, "rows": count, "finished": cursor is None})
        if cursor is None:
            return


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        computer, cuts = Computer(case["pages"]), 0
        for cut in case["cuts"] + [None]:
            computer.start(cut)
            try:
                run_export(computer, computer)
                break
            except PowerCut:
                cuts += 1
        night = computer.asked
        computer.start(None)
        run_export(computer, computer)
        print(json.dumps({
            "file": [row["no"] for row in computer.file],
            "morning": computer.asked - night,
            "too_many_pages": night > len(case["pages"]) + cuts,
        }, sort_keys=True))


main()
