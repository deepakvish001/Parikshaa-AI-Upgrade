import sys


class AttendanceSheet:
    def __init__(self):
        self.day = 1
        self.here = 0
        self.stamp = {}
        self.first = {}

    def punch(self, id, minute):
        if self.stamp.get(id) != self.day:
            self.stamp[id] = self.day
            self.first[id] = minute
            self.here += 1
        kept = self.first[id]
        return kept

    def when(self, id):
        found = self.first[id] if self.stamp.get(id) == self.day else -1
        return found

    def present(self):
        return sum(1 for day in self.stamp.values() if day == self.day)

    def new_day(self):
        self.day += 1
        self.here = 0


def main():
    data = iter(sys.stdin.read().split())
    sheet = AttendanceSheet()
    out = []
    for _ in range(int(next(data))):
        op = next(data)
        if op == "punch":
            who = int(next(data))
            out.append(sheet.punch(who, int(next(data))))
        elif op == "when":
            out.append(sheet.when(int(next(data))))
        elif op == "present":
            out.append(sheet.present())
        else:
            sheet.new_day()
    print(*out, sep="\n")


main()
