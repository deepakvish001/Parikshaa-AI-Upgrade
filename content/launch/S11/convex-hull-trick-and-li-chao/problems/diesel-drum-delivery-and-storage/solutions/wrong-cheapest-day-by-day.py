import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    need, price, fee, keep = ([int(v) for v in data[1 + k::4]] for k in range(4))
    before = [0] * (n + 1)
    for i in range(n):
        before[i + 1] = before[i] + keep[i]
    opened = [False] * n
    total = 0
    for i in range(n):
        if need[i] == 0:
            continue
        best, at = None, -1
        for j in range(max(0, i - 400), i + 1):
            cost = (price[j] + before[i] - before[j]) * need[i] + (0 if opened[j] else fee[j])
            if best is None or cost < best:
                best, at = cost, j
        opened[at] = True
        total += best
    print(total)


main()
