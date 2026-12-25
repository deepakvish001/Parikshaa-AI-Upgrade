import sys
from operator import mul

MOD = 1000000007


def times(x, y):
    cols = list(zip(*y))
    return [[sum(map(mul, row, col)) % MOD for col in cols] for row in x]


def window_walks(ways, queries):
    # queries holds (s, t, lo, hi) with gardens numbered from 1.
    k = len(ways)
    step = [[x % MOD for x in row] for row in ways]
    total = [[int(i == j) for j in range(k)] for i in range(k)]
    jumps, sums = [], []
    for _ in range(60):
        jumps.append(list(zip(*step)))
        sums.append(list(zip(*total)))
        more = times(total, step)
        total = [[(a + b) % MOD for a, b in zip(x, y)] for x, y in zip(total, more)]
        step = times(step, step)

    def shorter(s, t, length):
        row = [int(i == s) for i in range(k)]
        found, j = 0, 0
        while length:
            if length & 1:
                found += sum(map(mul, row, sums[j][t]))  # viz: bit
                row = [sum(map(mul, row, col)) % MOD for col in jumps[j]]
            length >>= 1
            j += 1
        return found

    answers = []
    for s, t, lo, hi in queries:
        answers.append((shorter(t - 1, s - 1, hi + 1) - shorter(t - 1, s - 1, lo)) % MOD)
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, q = data[0], data[1]
    ways = [data[2 + i * k: 2 + (i + 1) * k] for i in range(k)]
    at = 2 + k * k
    queries = [data[at + 4 * i: at + 4 * i + 4] for i in range(q)]
    print(*window_walks(ways, queries), sep="\n")


main()
