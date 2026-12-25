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
    return [(bell[n + 2] - 2 * bell[n + 1]) % M for n in queries]  # viz: answer


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    print("\n".join(map(str, total_scores(data[1:]))))


main()
