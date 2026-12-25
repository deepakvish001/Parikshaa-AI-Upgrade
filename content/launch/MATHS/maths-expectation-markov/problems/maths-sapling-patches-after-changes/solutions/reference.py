import sys


def patch_forecast(n, p, changes):
    # p is the list of n percents, changes is a list of (i, x) with i from 1. Return q + 1 numbers.
    a = [0] + list(p) + [0]
    total = 0
    for i in range(1, n + 1):
        total += a[i] * (100 - a[i - 1])  # viz: build
    out = [total]
    for i, x in changes:
        old = a[i] * (100 - a[i - 1]) + (a[i + 1] * (100 - a[i]) if i < n else 0)
        a[i] = x
        new = a[i] * (100 - a[i - 1]) + (a[i + 1] * (100 - a[i]) if i < n else 0)
        total += new - old
        out.append(total)  # viz: change
    return out


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, q = data[0], data[1]
    p = data[2:2 + n]
    changes = [(data[2 + n + 2 * k], data[3 + n + 2 * k]) for k in range(q)]
    print(*patch_forecast(n, p, changes))


main()
