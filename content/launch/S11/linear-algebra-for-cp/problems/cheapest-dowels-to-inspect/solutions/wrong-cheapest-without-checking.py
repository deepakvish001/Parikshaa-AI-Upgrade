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
    used = n - sum(1 for b in basis if b)
    return used, sum(sorted(cost)[:used])


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    cost = [int(x) for x in data[2:2 + n]]
    print(*cheapest_inspection(n, data[2 + n:2 + n + m], cost))


main()
