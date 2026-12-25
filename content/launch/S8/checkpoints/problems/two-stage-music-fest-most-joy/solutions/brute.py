import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, w = data[0], data[1]
    shows = [data[2 + 4 * i: 6 + 4 * i] for i in range(n)]
    shows.sort(key=lambda x: x[1])
    best = 0
    for mask in range(1, 1 << n):
        total = 0
        last = None
        ok = True
        for i in range(n):
            if not mask >> i & 1:
                continue
            stage, start, end, joy = shows[i]
            if last is not None:
                gap = 0 if last[0] == stage else w
                if start < last[1] + gap:
                    ok = False
                    break
            last = (stage, end)
            total += joy
        if ok:
            best = max(best, total)
    print(best)


main()
