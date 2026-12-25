import sys


def count_racks(m, k, a):
    # a[i] costumes of colour i. Return the number of rows with exactly k twin pairs, mod 1000000007.
    mod = 1000000007
    n = sum(a)
    pick = [[1]]
    for i in range(1, n + 2):
        row = pick[-1]
        pick.append([1] + [(row[j] + row[j + 1]) % mod for j in range(i - 1)] + [1])
    ways = [1]
    length = 0
    for c in a:
        nxt = [0] * (length + c)
        gaps = length + 1
        for s, v in enumerate(ways):
            if not v:
                continue
            for b in range(1, min(c, gaps) + 1):
                base = v * pick[c - 1][b - 1] % mod
                for j in range(max(0, b - (gaps - s)), min(b, s) + 1):
                    t = s - j + c - b
                    nxt[t] = (nxt[t] + base * pick[s][j] * pick[gaps - s][b - j]) % mod
        ways = nxt
        length += c  # viz: colour
    return ways[min(k, len(ways) - 1)] if k >= len(ways) else ways[k]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_racks(data[0], data[1], data[2:]))


main()
