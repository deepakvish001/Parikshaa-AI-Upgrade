import sys


def best_route(fee, k):
    m = len(fee[0])
    inf = 10**12
    table = [[inf] * k for _ in range(m)]
    for r, row in enumerate(fee):
        for c in range(m):
            here = [inf] * k
            if r == 0 and c == 0:
                here[row[0] % k] = row[0]
            for left in range(k):
                best = table[c][left]
                if c > 0 and table[c - 1][left] < best:
                    best = table[c - 1][left]
                if best < inf:
                    here[(best + row[c]) % k] = best + row[c]
            table[c] = here  # viz: stop
    for waste in range(k):
        bill = table[m - 1][(k - waste) % k]
        if bill < inf:
            return waste, bill


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    fee = [[int(x) for x in data[3 + i * m:3 + (i + 1) * m]] for i in range(n)]
    print(*best_route(fee, k))


main()
