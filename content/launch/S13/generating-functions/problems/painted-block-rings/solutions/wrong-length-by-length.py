import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    chains = [1] + data[2:]
    p = 998244353
    kinds = [0] * (n + 1)
    for i in range(1, n + 1):
        longer = sum(kinds[j] * chains[i - j] for j in range(1, i))
        kinds[i] = (chains[i] - longer) % p
    # after the first block: ways to fill i places, last paint equal to the first or not
    same = [1] + [0] * n
    other = [0] * (n + 1)
    for i in range(1, n + 1):
        s = o = 0
        for j in range(1, i + 1):
            s += kinds[j] * other[i - j]
            o += kinds[j] * (same[i - j] * (k - 1) + other[i - j] * (k - 2))
        same[i], other[i] = s % p, o % p
    out = []
    for i in range(1, n + 1):
        out.append(sum(j * kinds[j] * k * other[i - j] for j in range(1, i + 1)) % p)
    print(*out)


main()
