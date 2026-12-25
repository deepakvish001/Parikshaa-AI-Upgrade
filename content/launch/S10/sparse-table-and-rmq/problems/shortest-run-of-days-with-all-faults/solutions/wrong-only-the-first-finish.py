import sys
from bisect import bisect_right


def build_table(row):
    table = [row]
    half = 1
    while 2 * half <= len(row):
        prev = table[-1]
        table.append([x if x < y else y for x, y in zip(prev, prev[half:])])
        half *= 2
    return table


def shortest_run(a, x, queries):
    # queries holds pairs (l, r), 1-based. Return a list with one answer per pair.
    n = len(a)
    bits = [b for b in range(30) if x >> b & 1]
    last = [n] * 30
    end = [n] * n
    length = [n + 1] * n
    for i in range(n - 1, -1, -1):
        for b in bits:
            if a[i] >> b & 1:
                last[b] = i
        end[i] = max(last[b] for b in bits)
        if end[i] < n:
            length[i] = end[i] - i + 1
    table = build_table(length)
    out = []
    for l, r in queries:
        start = l - 1
        stop = bisect_right(end, end[start]) if end[start] < r else 0
        ans = -1
        if stop > start:
            k = (stop - start).bit_length() - 1
            ans = min(table[k][start], table[k][stop - (1 << k)])
        out.append(ans)  # viz: ans
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, x = data[0], data[1], data[2]
    a = data[3:3 + n]
    queries = [(data[3 + n + 2 * i], data[4 + n + 2 * i]) for i in range(q)]
    print("\n".join(map(str, shortest_run(a, x, queries))))


main()
