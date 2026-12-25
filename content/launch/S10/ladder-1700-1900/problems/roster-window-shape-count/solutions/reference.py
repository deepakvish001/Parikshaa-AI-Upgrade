import sys


def count_shapes(p, m):
    n = len(p)
    before = [-1] * n
    after = [-1] * n
    last = {}
    for i, v in enumerate(p):
        if v in last:
            before[i] = last[v]
            after[last[v]] = i
        last[v] = i
    mods = (998244353, 1004535809)
    bases = (135791, 246809)
    powers = []
    for mod, base in zip(mods, bases):
        row = [1] * (n + 1)
        for i in range(1, n + 1):
            row[i] = row[i - 1] * base % mod
        powers.append(row)
    total = [0, 0]
    for j in range(m):
        if before[j] >= 0:
            for k in (0, 1):
                total[k] = (total[k] + (j - before[j]) * powers[k][j]) % mods[k]
    seen = {}
    for l in range(n - m + 1):
        key = (total[0] * powers[0][n - l] % mods[0], total[1] * powers[1][n - l] % mods[1])
        seen[key] = seen.get(key, 0) + 1  # viz: window
        if l + m == n:
            break
        x, j = after[l], l + m
        for k in (0, 1):
            if 0 <= x < j:
                total[k] = (total[k] - (x - l) * powers[k][x]) % mods[k]
            if before[j] > l:
                total[k] = (total[k] + (j - before[j]) * powers[k][j]) % mods[k]
    return len(seen), max(seen.values())


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*count_shapes(data[2:], data[1]))


main()
