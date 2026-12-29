class TrackDown(Exception):
    """The tracking service did not answer."""


class Board:
    def __init__(self, track, timetable, fresh, stale, pause):
        # TODO: keep what you need
        self.timetable = timetable

    def minutes(self, now, stop):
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
