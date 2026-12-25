import sys
from operator import mul

MOD = 999983


def count_routes(n, words, K, paths, lengths):
    # paths: list of (kind, u, v) with kind 0.., camps from 1. Return one count per length.
    k = len(words)
    parts = [[ord(c) - 97 for c in word] for word in words]
    table = [[[[0] * n for _ in range(n)] for _ in range(k)]]
    size = [[1] * k]
    for kind, u, v in paths:
        table[0][kind][u - 1][v - 1] += 1
    cap = 10**18 + 1
    for t in range(1, K + 1):
        below = table[t - 1]
        row = []
        for x in range(k):
            product = below[parts[x][0]]
            for y in parts[x][1:]:
                columns = list(zip(*below[y]))
                product = [[sum(map(mul, line, col)) % MOD for col in columns] for line in product]
            row.append(product)
        table.append(row)
        size.append([min(cap, sum(size[t - 1][y] for y in parts[x])) for x in range(k)])
    answers = []
    for left in lengths:
        ways = [1] + [0] * (n - 1)
        stack = [(K, 0)]
        while left:
            t, x = stack.pop()
            if size[t][x] <= left:
                ways = [sum(map(mul, ways, col)) % MOD for col in zip(*table[t][x])]  # viz: take
                left -= size[t][x]
            else:
                stack.extend((t - 1, y) for y in reversed(parts[x]))
        answers.append(ways[n - 1])
    return answers


def main():
    data = sys.stdin.read().split()
    n, k, K, q = map(int, data[:4])
    words = data[4:4 + k]
    at = 4 + k
    m = int(data[at])
    at += 1
    paths = []
    for _ in range(m):
        paths.append((ord(data[at]) - 97, int(data[at + 1]), int(data[at + 2])))
        at += 3
    lengths = [int(x) for x in data[at:at + q]]
    print("\n".join(map(str, count_routes(n, words, K, paths, lengths))))


main()
