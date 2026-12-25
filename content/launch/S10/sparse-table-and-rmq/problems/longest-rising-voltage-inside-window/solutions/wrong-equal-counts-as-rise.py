import sys


def build_table(row):
    table = [row]
    half = 1
    while 2 * half <= len(row):
        prev = table[-1]
        table.append([x if x > y else y for x, y in zip(prev, prev[half:])])
        half *= 2
    return table


def longest_climb(v, queries):
    # queries holds pairs (l, r), 1-based. Return a list with one length per pair.
    n = len(v)
    up = [1] * n
    for i in range(1, n):
        if v[i] >= v[i - 1]:
            up[i] = up[i - 1] + 1
    last = [n - 1] * n
    for i in range(n - 2, -1, -1):
        last[i] = last[i + 1] if v[i + 1] >= v[i] else i
    table = build_table(up)
    out = []
    for l, r in queries:
        a, b = l - 1, r - 1
        end = min(last[a], b)
        ans = end - a + 1
        if end < b:
            k = (b - end).bit_length() - 1
            ans = max(ans, table[k][end + 1], table[k][b - (1 << k) + 1])
        out.append(ans)  # viz: ans
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    v = data[2:2 + n]
    queries = [(data[2 + n + 2 * i], data[3 + n + 2 * i]) for i in range(q)]
    print("\n".join(map(str, longest_climb(v, queries))))


main()
