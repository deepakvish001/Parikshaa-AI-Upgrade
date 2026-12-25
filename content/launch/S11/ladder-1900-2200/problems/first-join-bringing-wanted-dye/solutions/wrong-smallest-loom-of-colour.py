import sys
from bisect import bisect_left


def first_join(n, dye, joins, questions):
    # dye[i] is for loom i (index 0 unused); joins holds (a, b); questions holds (u, c).
    parent = list(range(n + 1))
    tail = list(range(n + 1))
    after = [0] * (n + 1)
    never = 10 ** 9
    seam = [never] * (n + 1)
    for t, (a, b) in enumerate(joins, start=1):
        while parent[a] != a:
            parent[a] = parent[parent[a]]
            a = parent[a]
        while parent[b] != b:
            parent[b] = parent[parent[b]]
            b = parent[b]
        if a != b:
            parent[b] = a
            after[tail[a]] = b
            seam[tail[a]] = t  # viz: join
            tail[a] = tail[b]
    place = [0] * (n + 1)
    line = []
    for root in range(1, n + 1):
        if parent[root] != root:
            continue
        w = root
        while w:
            place[w] = len(line)
            line.append(w)
            w = after[w]
    table = [[seam[w] for w in line]]
    width = 1
    while 2 * width <= n:
        row = table[-1]
        table.append(list(map(max, row[:-width], row[width:])))
        width *= 2
    spots = [[] for _ in range(n + 1)]
    for i, w in enumerate(line):
        spots[dye[w]].append(i)
    done = []
    for u, c in questions:
        here, found = place[u], sorted(spots[c], key=lambda i: line[i])[:1]
        k = bisect_left(found, here)
        best = never
        if k < len(found):
            right = found[k]
            if right == here:
                best = 0
            else:
                level = (right - here).bit_length() - 1
                best = max(table[level][here], table[level][right - (1 << level)])
        if k and best:
            left = found[k - 1]
            level = (here - left).bit_length() - 1
            best = min(best, max(table[level][left], table[level][here - (1 << level)]))
        done.append(best if best < never else -1)  # viz: ask
    return done


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    dye = [0] + data[3:3 + n]
    at = 3 + n
    joins = [(data[at + 2 * i], data[at + 2 * i + 1]) for i in range(m)]
    at += 2 * m
    questions = [(data[at + 2 * i], data[at + 2 * i + 1]) for i in range(q)]
    print(*first_join(n, dye, joins, questions), sep="\n")


main()
