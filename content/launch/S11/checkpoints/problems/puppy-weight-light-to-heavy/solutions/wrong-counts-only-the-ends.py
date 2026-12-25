import sys


def count_recoveries(w, queries):
    n = len(w)
    size = 1
    depth = 0
    while size < n:
        size *= 2
        depth += 1
    live = [0] * (2 * size)
    past = [0] * (2 * size)
    lazy = [0] * (2 * size)

    def push(leaf):
        for s in range(depth, 0, -1):
            k = leaf >> s
            t = lazy[k]
            if t:
                c = 2 * k
                past[c] += t * live[c]
                lazy[c] += t
                c += 1
                past[c] += t * live[c]
                lazy[c] += t
                lazy[k] = 0

    def switch(pos, value):
        k = pos + size
        push(k)
        live[k] = value
        k >>= 1
        while k:
            live[k] = live[2 * k] + live[2 * k + 1]
            past[k] = past[2 * k] + past[2 * k + 1]
            k >>= 1

    def tick(first, last):
        lo = first + size
        hi = last + size + 1
        a, b = lo, hi - 1
        while lo < hi:
            if lo & 1:
                past[lo] += live[lo]
                lazy[lo] += 1
                lo += 1
            if hi & 1:
                hi -= 1
                past[hi] += live[hi]
                lazy[hi] += 1
            lo >>= 1
            hi >>= 1
        for k in (a, b):
            k >>= 1
            while k:
                past[k] = past[2 * k] + past[2 * k + 1] + lazy[k] * live[k]
                k >>= 1

    def total(first, last):
        lo = first + size
        hi = last + size + 1
        push(lo)
        push(hi - 1)
        found = 0
        while lo < hi:
            if lo & 1:
                found += past[lo]
                lo += 1
            if hi & 1:
                hi -= 1
                found += past[hi]
            lo >>= 1
            hi >>= 1
        return found

    asked = [[] for _ in range(n)]
    for i, (l, r) in enumerate(queries):
        asked[r - 1].append((l - 1, i))
    answer = [0] * len(queries)
    low = []
    high = []
    for j in range(n):
        while low and w[low[-1]] > w[j]:
            switch(low.pop(), 0)
        low.append(j)
        switch(j, 1)
        while high and w[high[-1]] <= w[j]:
            high.pop()
        start = high[-1] + 1 if high else 0
        high.append(j)
        tick(start, j)  # viz: day
        pass
    for i, (l, r) in enumerate(queries):
        answer[i] = total(l - 1, r - 1)
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    w = data[2 : 2 + n]
    rest = data[2 + n :]
    queries = list(zip(rest[0::2], rest[1::2]))
    print("\n".join(map(str, count_recoveries(w, queries))))


main()
