import sys


def total_opening(c):
    mod = 1000000007
    n = sum(c)
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % mod
    inv = [1] * (n + 1)
    inv[n] = pow(fact[n], mod - 2, mod)
    for i in range(n, 0, -1):
        inv[i - 1] = inv[i] * i % mod
    sys.setrecursionlimit(20000)
    left = list(c)

    def walk():
        finishes, score = 0, 0
        for i in range(len(left)):
            if left[i]:
                left[i] -= 1
                sub, below = walk()
                left[i] += 1
                finishes += sub
                score += below + sub * sub
        return (finishes, score) if finishes else (1, 0)

    return walk()[1] % mod
    ways = [1]
    for size in c:
        piece = [inv[d] * inv[size - d] % mod * inv[size - d] % mod for d in range(size + 1)]
        merged = [0] * (len(ways) + size)
        for used, value in enumerate(ways):
            for d, weight in enumerate(piece):
                merged[used + d] = (merged[used + d] + value * weight) % mod  # viz: merge
        ways = merged
    total = 0
    for length in range(1, n + 1):
        rest = fact[n - length] * fact[n - length] % mod
        total = (total + fact[length] * rest % mod * ways[length]) % mod  # viz: add
    return total


def main():
    data = sys.stdin.read().split()
    c = [int(x) for x in data[1:]]
    print(total_opening(c))


main()
