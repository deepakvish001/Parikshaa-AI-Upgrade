import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    locks = [data[1 + 3 * i: 4 + 3 * i] for i in range(n)]
    gaps = [data[1 + 3 * n + 2 * i: 3 + 3 * n + 2 * i] for i in range(n - 1)]
    span = sum(b for _, b in gaps)
    low = min(t for t, _, _ in locks) - span
    high = max(t for t, _, _ in locks) + span
    best = None
    for i, (t, p, q) in enumerate(locks):
        now = {}
        for x in range(low, high + 1):
            own = p * (t - x) if x < t else q * (x - t)
            if i == 0:
                now[x] = own
            else:
                a, b = gaps[i - 1]
                before = [best[x - g] for g in range(a, b + 1) if x - g in best]
                if before:
                    now[x] = own + min(before)
        best = now
    print(min(best.values()))


main()
