import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        days, n, cap = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        start = [float(v) for v in data[at:at + n]]
        at += n
        shown = [[0.0] * n for _ in range(days)]
        for child in range(n):
            meter = start[child]
            for day in range(days):
                meter += float(data[at + day * n + child])
                if meter < 0:
                    meter = 0.0
                elif meter > cap:
                    meter = float(cap)
                shown[day][child] = meter
        at += days * n
        for row in shown:
            print(" ".join("%.1f" % v for v in row))


main()
