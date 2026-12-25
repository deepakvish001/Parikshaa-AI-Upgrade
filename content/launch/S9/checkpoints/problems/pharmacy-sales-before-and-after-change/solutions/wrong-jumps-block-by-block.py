import sys


def calmest(n, w, a):
    # a[0..n-1] are the codes. Return (smallest difference, number of moments with it).
    d = [0] * (max(a) + 1)
    extra = 0

    def change(code, by):
        nonlocal extra
        old = d[code]
        d[code] = old + by
        extra += max(old + by, 0) - max(old, 0)

    for i in range(w):
        change(a[i], -1)
        change(a[i + w], 1)
    best, times = extra, 1
    for p in range(w + 1, n - w + 1):
        change(a[p - w - 1], 1)
        change(a[p - 1], -2)
        change(a[p + w - 1], 1)  # viz: slide
        if (p - w) % w:
            continue
        if extra < best:
            best, times = extra, 1
        elif extra == best:
            times += 1
    return best, times


def main():
    data = sys.stdin.read().split()
    n, w = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    print(*calmest(n, w, a))


main()
