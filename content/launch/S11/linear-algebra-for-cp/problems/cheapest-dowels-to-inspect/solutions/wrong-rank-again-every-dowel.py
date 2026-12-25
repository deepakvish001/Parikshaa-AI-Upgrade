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

    def rank(rows):
        r = 0
        rows = rows[:]
        for k in range(len(rows)):
            v = rows[k]
            if v:
                r += 1
                low = v & -v
                for j in range(k + 1, len(rows)):
                    if rows[j] & low:
                        rows[j] ^= v
        return r

    rows = [int(row[::-1], 2) for row in checks]
    current = rank(rows)
    used, total = 0, 0
    for i in sorted(range(n), key=lambda d: cost[d]):
        after = rank(rows + [1 << i])
        if after > current:
            rows.append(1 << i)
            current = after
            used += 1
            total += cost[i]
    return used, total


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    cost = [int(x) for x in data[2:2 + n]]
    print(*cheapest_inspection(n, data[2 + n:2 + n + m], cost))


main()
