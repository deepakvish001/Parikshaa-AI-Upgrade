import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    cost = [int(x) for x in data[2:2 + n]]
    p = 1000000007
    basis = [None] * n

    def add(row):
        for c in range(n):
            f = row[c]
            if not f:
                continue
            if basis[c] is None:
                inv = pow(f, p - 2, p)
                basis[c] = [x * inv % p for x in row]
                return True
            row = [(x - f * y) % p for x, y in zip(row, basis[c])]
        return False

    rank = 0
    for s in data[2 + n:2 + n + m]:
        if rank == n:
            break
        if add([int(c) for c in s]):
            rank += 1
    free = n - rank
    used, total = 0, 0
    for i in sorted(range(n), key=lambda d: cost[d]):
        if used == free:
            break
        unit = [0] * n
        unit[i] = 1
        if add(unit):
            used += 1
            total += cost[i]
    print(used, total)


main()
