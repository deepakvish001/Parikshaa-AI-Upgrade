import sys


MOD = 998244353


def count_displays(n, s, r):
    # Return the number of displays of n beads, modulo MOD.
    half = (MOD + 1) // 2
    hs, hr = s * half % MOD, r * half % MOD
    both = hs + hr
    ways = [0, 0, 0, 0, 1]  # four zeros in front, then the answer for 0 beads
    for m in range(n):
        f2 = m * (m - 1)
        f3 = f2 * (m - 2) % MOD
        f4 = f3 * (m - 3) % MOD
        new = (m + s) * ways[-1] + f2 * (ways[-2] - (m - 2 + hs) * ways[-3] % MOD)
        new += f3 * both % MOD * ways[-4] - f4 * hr % MOD * ways[-5]
        ways.append(new % MOD)  # viz: next
    return ways[-1]


def main():
    n, s, r = map(int, sys.stdin.read().split())
    print(count_displays(n, s, r))


main()
