import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    timer, smart = data[2:2 + n], data[2 + n:2 + 2 * n]
    at = 2 + 2 * n
    corridors = []
    for _ in range(q):
        z = data[at]
        corridors.append((data[at + 1:at + 1 + z], data[at + 1 + z:at + 2 + 2 * z]))
        at += 2 + 2 * z
    best = None
    for mask in range(1 << n):
        total = 0
        for i in range(n):
            total += smart[i] if mask >> i & 1 else timer[i]
        for signals, price in corridors:
            total += price[sum(mask >> (v - 1) & 1 for v in signals)]
        if best is None or total < best:
            best = total
    print(best)


main()
