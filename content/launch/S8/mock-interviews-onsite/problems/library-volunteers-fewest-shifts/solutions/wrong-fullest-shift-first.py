import sys


def fewest_shifts(hours, limit, clashes):
    n = len(hours)
    bad = [0] * n
    for x, y in clashes:
        bad[x - 1] |= 1 << (y - 1)
        bad[y - 1] |= 1 << (x - 1)
    total = [0] * (1 << n)
    ok = [True] * (1 << n)
    for mask in range(1, 1 << n):
        low = (mask & -mask).bit_length() - 1
        rest = mask & (mask - 1)
        total[mask] = total[rest] + hours[low]
        ok[mask] = ok[rest] and total[mask] <= limit and not bad[low] & rest
    good = sorted((m for m in range(1, 1 << n) if ok[m]),
                  key=lambda m: (-total[m], -bin(m).count("1")))
    left, used = (1 << n) - 1, 0
    for m in good:
        if m & left == m:
            left ^= m
            used += 1
    return used


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit, m = data[:3]
    clashes = [(data[3 + n + 2 * i], data[4 + n + 2 * i]) for i in range(m)]
    print(fewest_shifts(data[3:3 + n], limit, clashes))


main()
