import sys


MOD = 1000000007


def count_throws(n, k, t):
    # Return the number of throws of n dice with k faces that total t, modulo MOD.
    prev = [1] + [0] * t
    for die in range(1, n + 1):
        cur = [0] * (t + 1)
        window = 0
        for s in range(1, min(t, die * k) + 1):
            window += prev[s - 1]
            if s > k:
                window -= prev[s - k - 1]
            cur[s] = window % MOD  # viz: cell
        prev = cur
    return prev[t]


def main():
    n, k, t = map(int, sys.stdin.read().split())
    print(count_throws(n, k, t))


main()
