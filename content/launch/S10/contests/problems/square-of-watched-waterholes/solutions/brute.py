import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    patrols = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(m)]
    mod = 998244353
    hundred = pow(100, mod - 2, mod)
    total = 0
    for mask in range(1 << m):
        chance = 1
        watched = set()
        for i, (l, r, p) in enumerate(patrols):
            if mask >> i & 1:
                chance = chance * p * hundred % mod
                watched.update(range(l, r + 1))
            else:
                chance = chance * (100 - p) * hundred % mod
        total = (total + chance * len(watched) ** 2) % mod
    print(total)


main()
