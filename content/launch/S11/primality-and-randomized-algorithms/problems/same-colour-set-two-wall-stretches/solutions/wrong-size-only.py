import sys
import random


def compare_stretches(colour, queries):
    # queries is a list of (l1, r1, l2, r2). Return one number per query.
    n = len(colour)
    ends = [[] for _ in range(n + 1)]
    for k, (l1, r1, l2, r2) in enumerate(queries):
        ends[r1].append((2 * k, l1))
        ends[r2].append((2 * k + 1, l2))
    mark = {}
    code = [0] * (n + 1)
    many = [0] * (n + 1)
    last = {}
    got = [(0, 0)] * (2 * len(queries))

    def add(i, value, one):
        while i <= n:
            code[i] ^= value
            many[i] += one
            i += i & -i

    def prefix(i):
        value, total = 0, 0
        while i:
            value ^= code[i]
            total += many[i]
            i &= i - 1
        return value, total

    for r in range(1, n + 1):
        c = colour[r - 1]
        if c not in mark:
            mark[c] = random.getrandbits(60)
        if c in last:
            add(last[c], mark[c], -1)
        add(r, mark[c], 1)
        last[c] = r
        if ends[r]:
            all_code, all_many = prefix(r)
            for slot, left in ends[r]:
                before_code, before_many = prefix(left - 1)
                got[slot] = (all_code ^ before_code, all_many - before_many)  # viz: stretch
    return [got[2 * k][1] if got[2 * k][1] == got[2 * k + 1][1] else -1 for k in range(len(queries))]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    colour = data[2:2 + n]
    rest = data[2 + n:]
    queries = [tuple(rest[4 * k:4 * k + 4]) for k in range(q)]
    print(*compare_stretches(colour, queries), sep="\n")


main()
