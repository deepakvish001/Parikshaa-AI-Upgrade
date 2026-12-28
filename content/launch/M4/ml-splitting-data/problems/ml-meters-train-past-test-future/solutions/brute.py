import sys


def future_rounds(day, use, first, window, gap, horizon):
    trains, tests, drifts = [], [], []
    start = first
    while start <= max(day):
        old, new = [], []
        for d, u in zip(day, use):
            if start <= d <= start + horizon - 1:
                new.append(u)
            days_before = start - gap - d
            if days_before >= 1 and (window == 0 or days_before <= window):
                old.append(u)
        trains.append(len(old))
        tests.append(len(new))
        drifts.append(sum(new) / len(new) - sum(old) / len(old) if old and new else 0.0)
        start += horizon
    return trains, tests, drifts


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, first, window, gap, horizon = data[at:at + 5]
        at += 5
        day = data[at:at + n]
        use = data[at + n:at + 2 * n]
        at += 2 * n
        a, b, c = future_rounds(day, use, first, window, gap, horizon)
        print(*a)
        print(*b)
        print(" ".join("%.6f" % x for x in c))


main()
