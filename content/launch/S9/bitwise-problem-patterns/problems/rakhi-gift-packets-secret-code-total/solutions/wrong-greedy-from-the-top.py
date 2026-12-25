import sys


def main():
    data = sys.stdin.read().split()
    n, S = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:]]
    w = []
    for b in range(30):
        c = sum(v >> b & 1 for v in a)
        w.append((c << b, (n - c) << b))
    rest, x = S, 0
    for b in range(29, -1, -1):
        low = sum(min(p) for p in w[:b])
        high = sum(max(p) for p in w[:b])
        for one in (0, 1):
            if low <= rest - w[b][one] <= high:
                rest -= w[b][one]
                x |= one << b
                break
    print(*((1, x) if rest == 0 else (0, -1)))


main()
