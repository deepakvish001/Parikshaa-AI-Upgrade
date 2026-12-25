import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    days = [data[2 + 3 * i:5 + 3 * i] for i in range(n)]
    starts = data[2 + 3 * n:2 + 3 * n + q]
    reach = [(min(starts), max(starts))]
    for m, d, a in days:
        reach.append((reach[-1][0] - m - d, reach[-1][1] + m + d))
    after = None  # after[z]: the sure total of the later days from position z
    for i in range(n - 1, -1, -1):
        m, d, a = days[i]
        now = {}
        for x in range(reach[i][0], reach[i][1] + 1):
            best = None
            for y in range(x - m, x + m + 1):
                worst = 0
                for z in range(y - d, y + d + 1):
                    worst = max(worst, abs(z - a) + (after[z] if after else 0))
                if best is None or worst < best:
                    best = worst
            now[x] = best
        after = now
    for s in starts:
        print(after[s])


main()
