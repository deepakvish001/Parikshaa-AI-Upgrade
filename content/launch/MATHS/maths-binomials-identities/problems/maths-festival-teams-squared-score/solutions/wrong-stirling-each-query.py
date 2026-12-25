import sys
from itertools import accumulate

M = 1000000007


def total_scores(queries):
    top = max(queries) + 2
    bell = [1]
    row = [1]
    for _ in range(top):
        bell.append(row[-1])
        row = [x % M for x in accumulate(row, initial=row[-1])]  # viz: row
    out = []
    for n in queries:
        ways = [1]
        for i in range(1, n + 1):
            ways = [0] + [(j * (ways[j] if j < i else 0) + ways[j - 1]) % M for j in range(1, i + 1)]
        out.append(sum(j * j * w for j, w in enumerate(ways)) % M)
    return out


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    print("\n".join(map(str, total_scores(data[1:]))))


main()
