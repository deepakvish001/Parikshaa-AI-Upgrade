import sys


def count_stretches(n, lines):
    # lines holds (a, b, d): a had d more than b. Return the number of stretches that can be true.
    parent = list(range(n + 1))
    offset = [0] * (n + 1)
    size = [1] * (n + 1)
    undo = []
    total = 0

    def add(i):
        a, b, d = lines[i]
        x = y = 0
        while parent[a] != a:
            x += offset[a]
            a = parent[a]
        while parent[b] != b:
            y += offset[b]
            b = parent[b]
        if a == b:
            return x - y == d
        gap = d - x + y
        if size[a] > size[b]:
            a, b, gap = b, a, -gap
        parent[a] = b
        offset[a] = gap
        size[b] += size[a]
        undo.append(a)
        return True

    def back(mark):
        while len(undo) > mark:
            a = undo.pop()
            size[parent[a]] -= size[a]
            parent[a] = a
            offset[a] = 0

    def solve(lo, hi, first, last):
        nonlocal total
        if lo > hi:
            return
        mid = (lo + hi) // 2
        mark = len(undo)
        for i in range(mid, min(hi + 1, first)):
            add(i)
        end = max(first, mid)
        while end < last and add(end):
            end += 1
        total += end - mid  # viz: found
        back(mark)
        for i in range(mid, min(hi + 1, first)):
            add(i)
        solve(lo, mid - 1, first, end)
        back(mark)
        for i in range(max(first, hi + 1), end):
            add(i)
        solve(mid + 1, hi, end, last)
        back(mark)

    solve(0, len(lines) - 1, 0, len(lines))
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    lines = [tuple(data[2 + 3 * i: 5 + 3 * i]) for i in range(m)]
    print(count_stretches(n, lines))


main()
