import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d, s, t = data[:4]
    a = data[4:]

    def go(day, first, second, who, run):
        if day == n:
            return 0
        best = None
        for jeep in (0, 1):
            streak = run + 1 if jeep == who else 1
            if streak > d:
                continue
            here = first if jeep == 0 else second
            cost = abs(a[day] - here) + go(day + 1, a[day] if jeep == 0 else first, a[day] if jeep == 1 else second, jeep, streak)
            if best is None or cost < best:
                best = cost
        return best

    print(go(0, s, t, -1, 0))


main()
