import sys


def lantern_turns(n, m, a, b):
    # Return (number of good turns, fewest presses), or (0, -1).
    da = [(a[(i + 1) % n] - a[i]) % m for i in range(n)]
    db = [(b[(i + 1) % n] - b[i]) % m for i in range(n)]
    fail = [0] * n
    k = 0
    for i in range(1, n):
        while k and db[i] != db[k]:
            k = fail[k - 1]
        if db[i] == db[k]:
            k += 1
        fail[i] = k
    count, best, k = 0, -1, 0
    for j in range(2 * n - 1):
        d = da[j % n]
        while k and d != db[k]:
            k = fail[k - 1]
        if d == db[k]:
            k += 1  # viz: match
        if k == n:
            r = j - n + 1
            x = (b[0] - a[r]) % m
            count += 1  # viz: found
            best = x if best < 0 else min(best, x)
            k = fail[k - 1]
    return count, best


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    b = [int(x) for x in data[2 + n:2 + 2 * n]]
    print(*lantern_turns(n, m, a, b))


main()
