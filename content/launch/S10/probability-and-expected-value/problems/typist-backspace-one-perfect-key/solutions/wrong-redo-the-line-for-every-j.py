import sys


def times_with_practice(n, a):
    # Return the n expected times modulo 998244353.
    mod = 998244353
    inv = [0] + [pow(x, mod - 2, mod) for x in range(1, 101)]
    grow = [100 * inv[x] % mod for x in a]
    pull = [(100 - x) * inv[x] % mod for x in a]
    before = [0] * n
    t = done = 0
    for i in range(n):
        before[i] = done
        t = (grow[i] + pull[i] * t) % mod
        done = (done + t) % mod  # viz: ahead
    again = []
    for j in range(n):
        t = total = 0
        for i in range(n):
            t = 1 if i == j else (grow[i] + pull[i] * t) % mod
            total += t
        again.append(total % mod)
    return again
    const = slope = 0
    result = [0] * n
    for i in range(n - 1, -1, -1):
        result[i] = (before[i] + 1 + const + slope) % mod  # viz: back
        const = (const + (1 + slope) * grow[i]) % mod
        slope = (1 + slope) * pull[i] % mod
    return result


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(*times_with_practice(n, data[1:n + 1]))


main()
