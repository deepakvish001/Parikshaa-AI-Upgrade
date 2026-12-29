class TrackDown(Exception):
    """The tracking service did not answer."""


class Board:
    def __init__(self, track, timetable, fresh, stale, pause):
        self.track, self.timetable = track, timetable
        self.fresh, self.stale, self.pause = fresh, stale, pause
        self.copies = {}    # stop -> (minutes, the second they were taken)
        self.failed = None  # the second of the last failed call, for all stops

    def minutes(self, now, stop):
        copy, taken = self.copies.get(stop, (None, None))
        if copy is not None and now - taken <= self.fresh:
            return copy, "fresh"
        if self.failed is None or now - self.failed >= self.pause:
            try:
                answer = self.track(stop)
                self.copies[stop] = (answer, now)
                return answer, "fresh"
            except TrackDown:
                self.failed = now
        if copy is not None and now - taken <= self.stale:
            return copy, "stale"
        self.copies[stop] = (self.timetable[stop], now)
        return self.timetable[stop], "default"


# ---- The program around your class. ----
def main():
    q = int(input())
    fresh, stale, pause = [int(x) for x in input().split()]
    timetable = {}
    for word in input().split():
        stop, number = word.split("=")
        timetable[stop] = int(number)
    says = {}
    calls = []

    def track(stop):
        calls.append(stop)
        if says.get(stop, "x") == "x":
            raise TrackDown()
        return int(says[stop])

    board = Board(track, timetable, fresh, stale, pause)
    for _ in range(q - 2):
        now, stop, answer = input().split()
        says.clear()
        calls.clear()
        says[stop] = answer
        number, mark = board.minutes(int(now), stop)
        print(stop, number, mark, len(calls))


main()
