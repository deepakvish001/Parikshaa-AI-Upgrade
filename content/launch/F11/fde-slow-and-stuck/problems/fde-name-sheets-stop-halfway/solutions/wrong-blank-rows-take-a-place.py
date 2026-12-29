import sys
import json


class Stop(Exception):
    """A rule of the machine or of the press was broken."""


class Night:
    """The file and the press; it counts the rows that wait in memory."""

    def __init__(self, parts, page):
        self.parts, self.page = parts, page
        self.room = page + max((len(p) for p in parts), default=0)
        self.at, self.waiting, self.printed = 0, 0, []

    def read(self):
        if self.at > len(self.parts) + 1000:
            sys.exit("the file is at its end: does your loop stop?")
        part = self.parts[self.at] if self.at < len(self.parts) else []
        self.at += 1
        self.waiting += sum(1 for row in part if row[1].strip())
        if self.waiting > self.room:
            raise Stop(f"{self.waiting} rows in memory, room for {self.room}")
        return [{"order": row[0], "name": row[1]} for row in part]

    def sheet(self, order, names):
        if not 1 <= len(names) <= self.page:
            raise Stop(f"a sheet with {len(names)} names")
        self.waiting -= len(names)
        self.printed.append([order, list(names)])


def print_names(reader, press, page):
    order, names, sheets, blank = None, [], 0, 0
    while True:
        part = reader.read()
        if not part:
            break
        for row in part:
            if not row["name"].strip():
                blank += 1
                room_used = len(names) + 1
                if names and room_used == page and row["order"] == order:
                    press.sheet(order, names)
                    sheets, names = sheets + 1, []
                continue
            if names and row["order"] != order:
                press.sheet(order, names)
                sheets, names = sheets + 1, []
            order = row["order"]
            names.append(row["name"])
            if len(names) == page:
                press.sheet(order, names)
                sheets, names = sheets + 1, []
    if names:
        press.sheet(order, names)
        sheets += 1
    return {"sheets": sheets, "blank": blank}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        night = Night(case["parts"], case["page"])
        try:
            said = print_names(night, night, case["page"])
            answer = {"printed": night.printed, "said": said}
        except Stop as why:
            answer = {"stopped": str(why)}
        print(json.dumps(answer, sort_keys=True))


main()
