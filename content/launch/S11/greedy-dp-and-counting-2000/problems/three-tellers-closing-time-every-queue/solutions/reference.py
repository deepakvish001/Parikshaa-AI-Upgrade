import sys
from itertools import accumulate


def total_closing(n, m):
    mod = 1000000007
    ways = [[0] * (m - e + 1) for e in range(m + 1)]
    ways[0][0] = 1
    passed = [a * (a + 1) // 2 + a * (m - a) for a in range(m + 1)]
    total = 0
    for _ in range(n):
        gain = sum(sum(x * y for x, y in zip(row, passed)) for row in ways)
        total = (total * m + gain) % mod
        prefix = [list(accumulate(row)) for row in ways]
        whole = [row[-1] % mod for row in prefix]
        new = []
        for e in range(m + 1):
            top = whole[e]
            size = m - e + 1
            row = [top - v for v in prefix[e]]
            for p in range(1, size):
                row[p] += whole[p + e]
            if e:
                for p in range(size):
                    row[p] += prefix[p][m - p - e]
            new.append([v % mod for v in row])
        ways = new
        finish = sum((a + e) * v for e, row in enumerate(ways) for a, v in enumerate(row))
        answer = (total + finish) % mod  # viz: customer
    return answer


def main():
    n, m = map(int, sys.stdin.read().split())
    print(total_closing(n, m))


main()
