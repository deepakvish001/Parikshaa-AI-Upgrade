import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, g, h = data[0], data[1], data[2]
    while h:
        g, h = h, g % h
    a = data[3:]
    best = None
    for mask in range(1 << n):
        changed = [0] * g
        total = 0
        for i in range(n):
            bit = mask >> i & 1
            changed[i % g] ^= bit
            total += -a[i] if bit else a[i]
        if min(changed) == max(changed) and (best is None or total > best):
            best = total
    print(best)


main()
