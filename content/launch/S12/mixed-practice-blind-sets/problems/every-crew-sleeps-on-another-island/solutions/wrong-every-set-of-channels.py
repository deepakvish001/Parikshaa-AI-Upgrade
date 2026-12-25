import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    channels = [data[1 + 3 * i: 4 + 3 * i] for i in range(n - 1)]
    best = 10**18
    for mask in range(1 << (n - 1)):
        seen = set()
        total = 0
        bits = mask
        for u, v, w in channels:
            if bits & 1:
                seen.update((u, v))
                total += w
            bits >>= 1
        if len(seen) == n:
            best = min(best, total)
    print(2 * best)


main()
