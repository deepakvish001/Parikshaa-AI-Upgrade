import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    cards = [int(x) for x in data[2:2 + n]]
    best = None
    for mask in range(1 << n):
        size = bin(mask).count("1")
        if size > k or (k - size) % 2 == 1:
            continue
        total = 0
        for i in range(n):
            total += -cards[i] if (mask >> i) & 1 else cards[i]
        if best is None or total > best:
            best = total
    print(best)


main()
