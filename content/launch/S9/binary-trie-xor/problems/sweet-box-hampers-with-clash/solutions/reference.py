import sys


def lively_hampers(n, k, a):
    size = 21 * n + 2
    child = [0] * (2 * size)
    last = [0] * size
    used = 1
    best = 0
    total = 0
    for r in range(1, n + 1):
        value = a[r - 1]
        node, partner = 0, 0
        for b in range(20, -1, -1):
            bit = (value >> b) & 1
            if (k >> b) & 1:
                node = child[2 * node + 1 - bit]
            else:
                other = child[2 * node + 1 - bit]
                if last[other] > partner:
                    partner = last[other]
                node = child[2 * node + bit]
            if not node:
                break
        if node and last[node] > partner:
            partner = last[node]
        if partner > best:
            best = partner  # viz: raise
        total += best  # viz: add
        node = 0
        for b in range(20, -1, -1):
            slot = 2 * node + ((value >> b) & 1)
            node = child[slot]
            if not node:
                node = child[slot] = used
                used += 1
            last[node] = r
    return total


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    print(lively_hampers(n, k, a))


main()
