class Period:
    def __init__(self, subject, start, end):
        self.subject, self.start, self.end = subject, start, end


class Timetable:
    def __init__(self, periods):
        own = self._copy(periods)
        own.sort(key=lambda p: p.start)
        for i, p in enumerate(own):
            if p.start >= p.end or (i > 0 and p.start < own[i - 1].end):
                raise ValueError("bad periods")
        self._given = periods
        self._own = None

    @property
    def _periods(self):
        if self._own is None:
            self._own = sorted(self._copy(self._given), key=lambda p: p.start)
        return self._own

    @staticmethod
    def _copy(periods):
        return [Period(p.subject, p.start, p.end) for p in periods]

    def at(self, minute):
        for p in self._periods:
            if p.start <= minute < p.end:
                return p.subject
        return "free"

    def busy(self):
        return sum(p.end - p.start for p in self._periods)

    def periods(self):
        return self._copy(self._periods)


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
