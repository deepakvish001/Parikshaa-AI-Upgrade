import sys


def main():
    data = sys.stdin.read().split()
    n, w = int(data[0]), int(data[1])
    a = data[2:2 + n]
    before, after = {}, {}
    missing = 0

    def add(block, other, code, by, sign):
        nonlocal missing
        was = code in after and code not in before
        block[code] = block.get(code, 0) + by
        if block[code] == 0:
            del block[code]
        missing += (code in after and code not in before) - was

    for i in range(w):
        add(before, after, a[i], 1, 0)
        add(after, before, a[i + w], 1, 0)
    best, times = missing, 1
    for p in range(w + 1, n - w + 1):
        add(before, after, a[p - w - 1], -1, 0)
        add(after, before, a[p - 1], -1, 0)
        add(before, after, a[p - 1], 1, 0)
        add(after, before, a[p + w - 1], 1, 0)
        if missing < best:
            best, times = missing, 1
        elif missing == best:
            times += 1
    print(best, times)


main()
