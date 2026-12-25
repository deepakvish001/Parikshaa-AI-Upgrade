import sys


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    at = 3
    rules = []
    for _ in range(m):
        rules.append((int(data[at]) - 1, int(data[at + 1]) - 1, int(data[at + 2])))
        at += 3
    fixed = []
    for _ in range(k):
        fixed.append((int(data[at]) - 1, data[at + 1]))
        at += 2
    best = -1
    for mask in range(1 << n):
        # bit 1 means set A
        if any((mask >> x & 1) != (s == "A") for x, s in fixed):
            continue
        if any((mask >> u & 1) ^ (mask >> v & 1) != w for u, v, w in rules):
            continue
        total = bin(mask).count("1")
        if best < 0 or total < best:
            best = total
    print(best)


main()
