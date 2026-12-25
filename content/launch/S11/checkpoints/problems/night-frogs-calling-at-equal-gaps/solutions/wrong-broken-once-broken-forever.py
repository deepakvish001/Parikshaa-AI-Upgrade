import sys


def steady_callers(a, queries):
    # a[0] is hour 1; queries holds (l, r) pairs. Return a list of counts.
    n = len(a)
    tree = [0] * (n + 2)

    def add(i, v):
        while i <= n:
            tree[i] += v
            i += i & -i

    ending = [[] for _ in range(n + 1)]
    for k, (l, r) in enumerate(queries):
        ending[r].append((l, k))
    out = [0] * len(queries)
    last = [0] * (n + 1)
    before = [0] * (n + 1)
    low = [0] * (n + 1)
    for r in range(1, n + 1):
        c = a[r - 1]
        p = last[c]
        if p:
            add(low[c] + 1, -1)
            add(p + 1, 1)
            if before[c] and r - p != p - before[c]:
                low[c] = n
        if low[c] >= n:
            before[c], last[c] = p, r
            for l, k in ending[r]:
                total, i = 0, l
                while i:
                    total += tree[i]
                    i &= i - 1
                out[k] = total
            continue
        add(low[c] + 1, 1)
        add(r + 1, -1)  # viz: call
        before[c], last[c] = p, r
        for l, k in ending[r]:
            total, i = 0, l
            while i:
                total += tree[i]
                i &= i - 1
            out[k] = total
    return out


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    a = [next(data) for _ in range(n)]
    queries = [(next(data), next(data)) for _ in range(q)]
    print("\n".join(map(str, steady_callers(a, queries))))


main()
