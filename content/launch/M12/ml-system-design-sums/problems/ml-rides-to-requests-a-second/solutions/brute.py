import sys


def daily_load(users, copies, days, rows):
    busiest = 0.0
    whole = 0.0
    for hour in range(24):
        here = 0.0
        for calls, size, keep, shape in rows:
            total = sum(shape)
            part = shape[hour] / total if total > 0 else 1 / 24
            here += users * calls * part
        whole += here
        busiest = max(busiest, here / 3600)
    disk = 0.0
    for calls, size, keep, shape in rows:
        held = keep if keep < days else days
        disk += held * size * calls * users * copies / 1e9
    return whole / (24 * 3600), busiest, disk


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, users, copies, days = (int(v) for v in data[at:at + 4])
        at += 4
        rows = []
        for _ in range(k):
            rows.append((float(data[at]), int(data[at + 1]), int(data[at + 2]), [int(v) for v in data[at + 3:at + 27]]))
            at += 27
        print("%.6f %.6f %.6f" % daily_load(users, copies, days, rows))


main()
