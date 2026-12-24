import sys


class AttendanceSheet:
    def __init__(self):
        pass

    def punch(self, id, minute):
        return -1

    def when(self, id):
        return -1

    def present(self):
        return 0

    def new_day(self):
        pass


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
