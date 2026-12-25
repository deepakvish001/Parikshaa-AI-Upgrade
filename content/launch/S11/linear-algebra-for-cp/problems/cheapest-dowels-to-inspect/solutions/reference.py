import sys


def cheapest_inspection(n, checks, cost):
    basis = [0] * n

    def add(v):
        while v:
            top = v.bit_length() - 1
            if not basis[top]:
                basis[top] = v
                return True
            v ^= basis[top]
        return False

    for row in checks:
        add(int(row[::-1], 2))  # viz: check
    used, total = 0, 0
    for i in sorted(range(n), key=lambda d: cost[d]):
        if add(1 << i):
            used += 1
            total += cost[i]
        now = used  # viz: cut
    return used, total


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    cost = [int(x) for x in data[2:2 + n]]
    print(*cheapest_inspection(n, data[2 + n:2 + n + m], cost))


main()
