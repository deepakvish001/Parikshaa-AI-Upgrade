import sys


def run_out_chances(c):
    # c[0] is the number of screws of size 1. Return the m probabilities mod 998244353.
    P = 998244353
    first, others = c[0], c[1:]
    m = len(c)
    total = sum(others)
    ways = [[0] * (total + 1) for _ in range(m)]
    ways[0][0] = 1
    for i, size in enumerate(others, 1):
        for j in range(i, 0, -1):
            row, prev = ways[j], ways[j - 1]
            row[size:] = map(add, row[size:], prev[:total + 1 - size])  # viz: take
    inverse = [pow(first + s, P - 2, P) for s in range(total + 1)]
    group = []
    for j in range(m):
        group.append(sum(map(mul, ways[j], inverse)) % P * first % P)  # viz: group
    choose = [[0] * m for _ in range(m)]
    for j in range(m):
        choose[j][0] = 1
        for r in range(1, j + 1):
            choose[j][r] = (choose[j - 1][r - 1] + choose[j - 1][r]) % P
    result = []
    for r in range(m):
        value = 0
        for j in range(r, m):
            term = choose[j][r] * group[j]
            value += -term if (j - r) % 2 else term
        result.append(value % P)  # viz: exact
    return result


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*run_out_chances(data[1:]))


from operator import add, mul
main()
