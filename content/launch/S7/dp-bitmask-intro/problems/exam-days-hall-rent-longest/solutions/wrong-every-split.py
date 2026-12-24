import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, h = d[0], d[1], d[2]
    ln = d[3:3 + n]
    rest = d[3 + n:]
    bad = set()
    for i in range(m):
        a, b = rest[2 * i] - 1, rest[2 * i + 1] - 1
        bad.add((a, b))
        bad.add((b, a))
    days = []
    best = [sum(ln)]

    def go(i):
        if i == n:
            best[0] = min(best[0], sum(max(ln[x] for x in day) for day in days))
            return
        for day in days:
            if len(day) < h and all((i, x) not in bad for x in day):
                day.append(i)
                go(i + 1)
                day.pop()
        days.append([i])
        go(i + 1)
        days.pop()

    go(0)
    print(best[0])


main()
