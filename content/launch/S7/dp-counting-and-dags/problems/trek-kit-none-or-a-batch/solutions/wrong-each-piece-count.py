import sys


def count_loads(w, s, lo, hi):
    # kind i: weight s[i], take 0 or lo[i]..hi[i] pieces. Return the loads of weight w mod 1000000007.
    mod = 1000000007
    dp = [1] + [0] * w
    for size, least, most in zip(s, lo, hi):
        new = dp[:]
        for x in range(w + 1):
            for k in range(least, min(most, x // size) + 1):
                new[x] = (new[x] + dp[x - k * size]) % mod
        dp = new
    return dp[w]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, w = data[0], data[1]
    end = 2 + 3 * n
    print(count_loads(w, data[2:end:3], data[3:end:3], data[4:end:3]))


main()
