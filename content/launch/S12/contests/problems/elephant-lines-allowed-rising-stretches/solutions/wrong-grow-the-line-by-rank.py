import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    allowed = set(data[2:])
    longest = max(allowed)
    MOD = 998244353
    table = [[1]] + [[0] for _ in range(longest - 1)]
    for total in range(2, n + 1):
        fresh = []
        ending = [0] * (total - 1)
        for size in range(1, longest + 1):
            if size in allowed:
                ending = [(a + b) % MOD for a, b in zip(ending, table[size - 1])]
        suffix = [0] * total
        for r in range(total - 2, -1, -1):
            suffix[r] = (suffix[r + 1] + ending[r]) % MOD
        fresh.append(suffix)
        for size in range(1, longest):
            prefix = [0] * total
            for r in range(1, total):
                prefix[r] = (prefix[r - 1] + table[size - 1][r - 1]) % MOD
            fresh.append(prefix)
        table = fresh
    print(sum(sum(table[s - 1]) for s in allowed) % MOD)


main()
