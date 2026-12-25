import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    c = data[1:]
    P = 998244353
    m = len(c)
    group = [0] * m
    inverse = {}
    for mask in range(1 << (m - 1)):
        s, j = 0, 0
        for i in range(m - 1):
            if mask >> i & 1:
                s += c[i + 1]
                j += 1
        if s not in inverse:
            inverse[s] = pow(c[0] + s, P - 2, P)
        group[j] = (group[j] + c[0] * inverse[s]) % P
    choose = [[1]]
    for j in range(1, m):
        choose.append([1] + [choose[-1][r - 1] + choose[-1][r] for r in range(1, j)] + [1])
    print(*[sum((-1) ** (j - r) * choose[j][r] * group[j] for j in range(r, m)) % P for r in range(m)])


main()
