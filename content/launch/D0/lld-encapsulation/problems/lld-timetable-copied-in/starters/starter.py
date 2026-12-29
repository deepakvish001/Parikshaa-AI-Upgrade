class Period:
    def __init__(self, subject, start, end):
        self.subject, self.start, self.end = subject, start, end


class Timetable:
    def __init__(self, periods):
        pass  # TODO

    def at(self, minute):
        return ""

    def busy(self):
        return 0

    def periods(self):
        return []


# ---- The program around your classes. ----
def text(periods):
    return " ".join(f"{p.subject}:{p.start}-{p.end}" for p in periods) or "-"


def set_times(periods, i, start, end):
    if i <= len(periods):
        periods[i - 1].start, periods[i - 1].end = start, end


def main():
    draft, table = [], Timetable([])
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "put":
            draft.append(Period(a[0], int(a[1]), int(a[2])))
        elif name == "edit":
            set_times(draft, *map(int, a))
        elif name == "smudge":
            set_times(table.periods(), *map(int, a))
        elif name == "drop":
            if int(a[0]) <= len(draft):
                draft.pop(int(a[0]) - 1)
        elif name == "build":
            try:
                table = Timetable(draft)
                print("ok")
            except ValueError:
                print("error")
        elif name == "at":
            print(table.at(int(a[0])))
        elif name == "busy":
            print(table.busy())
        else:
            print(text(draft if name == "draft" else table.periods()))


main()
