import sys


def count_blocks(n, ropes):
    m = len(ropes)
    ends = [(0, 0)] + list(ropes)
    root = list(range(n + 1))
    size = [1] * (n + 1)
    log = []
    groups = [n]

    def add(lo, hi):
        for i in range(lo, hi + 1):
            join(i)

    def join(i):
        a, b = ends[i]
        while root[a] != a:
            a = root[a]
        while root[b] != b:
            b = root[b]
        if a != b:
            if size[a] < size[b]:
                a, b = b, a
            root[b] = a
            size[a] += size[b]
            log.append(b)
            groups[0] -= 1

    def undo(mark):
        while len(log) > mark:
            b = log.pop()
            size[root[b]] -= size[b]
            root[b] = b
            groups[0] += 1

    first = [0] * (m + 1)
    last = [0] * (m + 1)

    def lower(lo, hi, rlo, rhi):
        # on entry the ropes hi .. rlo-1 are joined
        if lo > hi:
            return
        mid = (lo + hi) // 2
        start = len(log)
        add(mid, min(hi, rlo) - 1)
        r = max(rlo, mid) - 1
        while groups[0] > 1 and r < min(rhi, m):
            r += 1
            join(r)
        first[mid] = r if groups[0] == 1 else m + 1  # viz: low
        undo(start)
        add(mid - 1 if mid > 1 else 1, min(hi, rlo) - 1) if lo < mid else None
        lower(lo, mid - 1, rlo, first[mid])
        undo(start)
        add(max(rlo, hi), first[mid] - 1) if mid < hi else None
        lower(mid + 1, hi, first[mid], rhi)
        undo(start)

    def upper(lo, hi, rlo, rhi):
        # on entry the ropes 1 .. lo-1 and rhi+1 .. m are joined
        if lo > hi:
            return
        mid = (lo + hi) // 2
        start = len(log)
        add(lo, mid - 1)
        r = rhi
        floor = max(rlo, mid - 1)
        while groups[0] > 1 and r > floor:
            join(r)
            r -= 1
        last[mid] = r if groups[0] == 1 else mid - 1  # viz: high
        undo(start)
        add(last[mid] + 1, rhi) if lo < mid else None
        upper(lo, mid - 1, rlo, last[mid])
        undo(start)
        add(lo, mid) if mid < hi else None
        upper(mid + 1, hi, last[mid], rhi)
        undo(start)

    lower(1, m, 1, m + 1)
    upper(1, m, 0, m)
    return sum(max(0, last[l] - max(first[l], l) + 1) for l in range(1, m + 1))


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    ropes = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    print(count_blocks(n, ropes))


main()
