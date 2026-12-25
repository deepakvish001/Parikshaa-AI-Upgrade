import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, q = data[:2]
    a = data[2:2 + n]
    c = data[2 + n:2 + 2 * n]
    w = data[2 + 2 * n:2 + 3 * n]
    at = 2 + 3 * n
    for _ in range(q):
        i, x, y, z = data[at:at + 4]
        at += 4
        a[i - 1], c[i - 1], w[i - 1] = x, y, z
        best = 0
        for start in range(min(w[-1], a[-1]) + 1):
            came, total = start, 0
            for k in range(n):
                used = min(c[k], came)
                own = min(a[k], c[k] - used)
                total += used + own
                came = min(w[k], a[k] - own)
            if came >= start:
                best = max(best, total)
        print(best)


main()
