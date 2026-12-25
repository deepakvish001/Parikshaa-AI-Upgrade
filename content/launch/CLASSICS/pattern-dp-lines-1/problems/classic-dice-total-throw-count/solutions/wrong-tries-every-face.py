import sys


MOD = 998244353


def count_throws(n, k, t):
    # Return the number of throws of n dice with k faces that total t, modulo MOD.
    prev = [1] + [0] * t
    for die in range(1, n + 1):
        cur = [0] * (t + 1)
        for s in range(1, min(t, die * k) + 1):
            for face in range(1, min(k, s) + 1):
                cur[s] = (cur[s] + prev[s - face]) % MOD
        prev = cur
    return prev[t]


def main():
    n, k, t = map(int, sys.stdin.read().split())
    print(count_throws(n, k, t))


main()
