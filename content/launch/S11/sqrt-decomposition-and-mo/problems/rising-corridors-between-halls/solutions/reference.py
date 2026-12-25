import sys
from collections import Counter
from math import isqrt

V = 10001
S = 100


def rising_counts(value, start, end, x, w):
    # value[v] is the coin of hall v (value[0] is unused). Corridor i goes start[i] -> end[i]; change j is (x[j], w[j]).
    value = value[:]
    n = len(value) - 1
    ahead = [[] for _ in range(n + 1)]
    behind = [[] for _ in range(n + 1)]
    for a, b in zip(start, end):
        ahead[a].append(b)
        behind[b].append(a)
    limit = 3 * isqrt(len(start)) + 1
    busy = [len(ahead[v]) + len(behind[v]) > limit for v in range(n + 1)]
    tables = {}

    def counts(others):
        one, block = [0] * V, [0] * (V // S + 1)
        for u in others:
            one[value[u]] += 1
            block[value[u] // S] += 1
        return one, block

    for h in range(1, n + 1):
        if busy[h]:
            tables[h] = (counts(ahead[h]), counts(behind[h]))
    # told_of_me[u]: each table of a busy hall that counts u, and how many times it counts u
    told_of_me = [[] for _ in range(n + 1)]
    for h, (out_table, in_table) in tables.items():
        for table, others in ((out_table, ahead[h]), (in_table, behind[h])):
            for u, times in Counter(others).items():
                told_of_me[u].append((table, times))
    rising = sum(1 for a, b in zip(start, end) if value[b] > value[a])
    answers = []
    for v, new in zip(x, w):
        old = value[v]
        if busy[v]:
            (out_one, out_block), (in_one, in_block) = tables[v]
            for t, sign in ((new, 1), (old, -1)):
                cut = t // S
                above = sum(out_block[cut + 1:]) + sum(out_one[t + 1:(cut + 1) * S])
                below = sum(in_block[:cut]) + sum(in_one[cut * S:t])
                rising += sign * (above + below)
        else:
            for u in ahead[v]:
                rising += (value[u] > new) - (value[u] > old)
            for u in behind[v]:
                rising += (value[u] < new) - (value[u] < old)
        value[v] = new
        a, b = old // S, new // S
        for (one, block), times in told_of_me[v]:
            one[old] -= times
            one[new] += times
            block[a] -= times
            block[b] += times
        answers.append(rising)  # viz: change
    return answers


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, m, q = next(data), next(data), next(data)
    value = [0] + [next(data) for _ in range(n)]
    start, end = [], []
    for _ in range(m):
        start.append(next(data))
        end.append(next(data))
    x, w = [], []
    for _ in range(q):
        x.append(next(data))
        w.append(next(data))
    print(*rising_counts(value, start, end, x, w), sep="\n")


main()
