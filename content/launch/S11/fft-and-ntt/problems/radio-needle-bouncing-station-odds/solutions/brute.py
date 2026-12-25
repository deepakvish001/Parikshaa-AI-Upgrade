import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, s, k, t = data[:4]
    jumps = data[4:]
    mod = 998244353
    share = pow(2 * t, mod - 2, mod)
    now = [0] * m
    now[s - 1] = 1
    for _ in range(k):
        after = [0] * m
        for x in range(m):
            for d in jumps:
                for y in (x - d, x + d):
                    if y < 0:
                        y = -y
                    if y > m - 1:
                        y = 2 * (m - 1) - y
                    after[y] = (after[y] + now[x] * share) % mod
        now = after
    print(*now)


main()
