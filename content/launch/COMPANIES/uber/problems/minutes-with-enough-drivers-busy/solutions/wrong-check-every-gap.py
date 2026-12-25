import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    rides = [data[2 + 3 * i: 5 + 3 * i] for i in range(n)]
    times = sorted({t for _, s, e in rides for t in (s, e)})
    total = best = run = 0
    for a, b in zip(times, times[1:]):
        busy = {d for d, s, e in rides if s <= a and b <= e}
        if len(busy) >= k:
            total += b - a
            run += b - a
            best = max(best, run)
        else:
            run = 0
    print(total, best)


main()
