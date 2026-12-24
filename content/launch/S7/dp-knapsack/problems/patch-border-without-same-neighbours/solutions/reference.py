import sys


def count_borders(n, L, sizes):
    MOD = 1000000007
    end = [[0] * n for _ in range(L + 1)]
    total = [0] * (L + 1)
    for t in range(1, L + 1):
        row = end[t]
        for i, s in enumerate(sizes):
            if s == t:
                row[i] = 1
            elif s < t:
                row[i] = (total[t - s] - end[t - s][i]) % MOD
        total[t] = sum(row) % MOD  # viz: length
    return total[L]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_borders(data[0], data[1], data[2:]))


main()
