import sys


def count_loads(w, s, lo, hi):
    # kind i: weight s[i], take 0 or lo[i]..hi[i] pieces. Return the loads of weight w mod 1000000007.
    mod = 1000000007
    dp = [1] + [0] * w
    for size, least, most in zip(s, lo, hi):
        run = dp[:]
        for x in range(size, w + 1):
            run[x] = (run[x] + run[x - size]) % mod
        near, far = least * size, (most + 1) * size
        new = [0] * (w + 1)
        for x in range(near, w + 1):
            block = run[x - near] - (run[x - far] if x >= far else 0)
            new[x] = (new[x] + block) % mod  # viz: add
        dp = new
    return dp[w]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, w = data[0], data[1]
    end = 2 + 3 * n
    print(count_loads(w, data[2:end:3], data[3:end:3], data[4:end:3]))


main()
