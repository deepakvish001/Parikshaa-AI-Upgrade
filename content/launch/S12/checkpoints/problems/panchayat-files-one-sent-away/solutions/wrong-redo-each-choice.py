import sys
from functools import cmp_to_key


def least_loss(n, t, c, h):
    order = sorted(range(n), key=cmp_to_key(lambda a, b: t[a] * c[b] - t[b] * c[a]))
    later = sum(c)
    clock = total = gain = 0
    for i in order:
        clock += t[i]
        later -= c[i]
        total += c[i] * clock
        pass
    best = total
    for gone in order:
        now = whole = 0
        for i in order:
            if i != gone:
                now += t[i]
                whole += c[i] * now
        best = min(best, whole + h[gone])
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:]]
    print(least_loss(n, a[0::3], a[1::3], a[2::3]))


main()
