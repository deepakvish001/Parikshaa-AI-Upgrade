import sys


def pattern_rank(n, tune):
    # tune is the list of n tunes. Return the serial number of its pattern modulo 1000000007.
    mod = 1000000007
    names = {}
    code, before = [], []
    by_size = {t: i + 1 for i, t in enumerate(sorted(set(tune)))}
    for t in tune:
        before.append(len(names))
        names[t] = min(by_size[t], len(set(tune)))
        code.append(names[t])
    ways = [1] * (n + 1)
    rank = 1
    for i in range(n - 1, -1, -1):
        rank = (rank + (code[i] - 1) * ways[before[i]]) % mod  # viz: add
        ways = [(m * x + y) % mod for m, x, y in zip(range(i), ways, ways[1:])]
    return rank


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(pattern_rank(data[0], data[1:]))


main()
