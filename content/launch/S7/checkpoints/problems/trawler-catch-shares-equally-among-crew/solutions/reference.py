import sys


def fair_routes(r, c, k, fish):
    mod = 1000000007
    row = [[0] * k for _ in range(c)]
    for i in range(r):
        for j in range(c):
            new = [0] * k
            add = fish[i][j] % k
            if i == 0 and j == 0:
                new[add] = 1
            else:
                up = row[j]
                left = row[j - 1] if j > 0 else None
                for m in range(k):
                    v = up[m] if i > 0 else 0
                    if left is not None:
                        v += left[m]
                    if v:
                        new[(m + add) % k] = v % mod
            row[j] = new  # viz: square
    return row[c - 1][0]


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c, k = data[:3]
    fish = [data[3 + i * c:3 + (i + 1) * c] for i in range(r)]
    print(fair_routes(r, c, k, fish))


main()
