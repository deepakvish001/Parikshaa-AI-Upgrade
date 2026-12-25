import sys


MOD = 1000000007


def bindings(n, K, x):
    # x[i][j]: pages of diary i that show star j.
    pages = [sum(column) for column in zip(*x)]
    small = [[int(a == b) for b in range(K)] for a in range(K)]
    result = 1
    for i in range(n - 1):
        row = x[i]
        lines = 0  # all pairs of equal stars between diary i and any diary, itself too
        for a, b in zip(row, pages):
            lines += a * b
        if lines == 0:
            return 0
        result = result * lines % MOD  # viz: diary
        inverse = pow(lines, MOD - 2, MOD)
        for a in range(K):
            if row[a]:
                part = row[a] * inverse % MOD
                line = small[a]
                for b in range(a, K):
                    line[b] -= part * row[b]
    for a in range(K):
        for b in range(a, K):
            small[a][b] = small[b][a] = small[a][b] % MOD
    for a in range(K):
        pivot = a
        while pivot < K and small[pivot][a] == 0:
            pivot += 1
        if pivot == K:
            return 0
        if pivot != a:
            small[a], small[pivot] = small[pivot], small[a]
            result = -result
        result = result * small[a][a] % MOD
        inverse = pow(small[a][a], MOD - 2, MOD)
        for r in range(a + 1, K):
            times = small[r][a] * inverse % MOD
            for b in range(a, K):
                small[r][b] = (small[r][b] - times * small[a][b]) % MOD
    return result % MOD


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, K = data[0], data[1]
    print(bindings(n, K, [data[2 + i * K : 2 + i * K + K] for i in range(n)]))


main()
