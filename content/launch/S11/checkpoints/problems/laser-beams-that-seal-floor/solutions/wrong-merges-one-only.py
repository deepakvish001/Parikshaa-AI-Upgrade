import sys
import bisect


def sealed_patches(n, x1, y1, x2, y2):
    heights = sorted({y1[i] for i in range(n) if y1[i] == y2[i]})
    size = len(heights)
    count = [0] * (4 * size + 4)
    group = [-1] * (4 * size + 4)  # the one group of all active beams below a node, or -1
    root = list(range(n))
    merged = 0
    meetings = 0

    def find(a):
        while root[a] != a:
            root[a] = root[root[a]]
            a = root[a]
        return a

    def push(node):
        if group[node] >= 0:
            for child in (2 * node, 2 * node + 1):
                if count[child]:
                    group[child] = group[node]

    def pull(node):
        a, b = 2 * node, 2 * node + 1
        count[node] = count[a] + count[b]
        if not count[a]:
            group[node] = group[b]
        elif not count[b]:
            group[node] = group[a]
        elif group[a] >= 0 and group[b] >= 0 and find(group[a]) == find(group[b]):
            group[node] = group[a]
        else:
            group[node] = -1

    def change(node, lo, hi, at, beam):
        if lo == hi:
            count[node] = 0 if beam < 0 else 1
            group[node] = beam
            return
        push(node)
        mid = (lo + hi) // 2
        if at <= mid:
            change(2 * node, lo, mid, at, beam)
        else:
            change(2 * node + 1, mid + 1, hi, at, beam)
        pull(node)

    def take(node, lo, hi, left, right, beam):
        nonlocal merged, meetings
        if right < lo or hi < left or not count[node]:
            return
        if left <= lo and hi <= right and group[node] >= 0:
            meetings += count[node]
            a, b = find(group[node]), find(beam)
            if a != b:
                root[a] = b
                merged += 1
            return
        push(node)
        mid = (lo + hi) // 2
        if lo == 0 and hi == size - 1:
            first = [False]

            def one(x, a, b):
                nonlocal merged
                if first[0] or right < a or b < left or not count[x]:
                    return
                if a == b:
                    first[0] = True
                    p, q = find(group[x]), find(beam)
                    if p != q:
                        root[p] = q
                        merged += 1
                    return
                push(x)
                one(2 * x, a, (a + b) // 2)
                one(2 * x + 1, (a + b) // 2 + 1, b)

            def total(x, a, b):
                nonlocal meetings
                if right < a or b < left or not count[x]:
                    return
                if left <= a and b <= right:
                    meetings += count[x]
                    return
                total(2 * x, a, (a + b) // 2)
                total(2 * x + 1, (a + b) // 2 + 1, b)

            one(node, lo, hi)
            total(node, lo, hi)
            return
        take(2 * node, lo, mid, left, right, beam)
        take(2 * node + 1, mid + 1, hi, left, right, beam)
        pull(node)

    events = []
    for i in range(n):
        if y1[i] == y2[i]:
            events.append((x1[i], 0, i))
            events.append((x2[i], 2, i))
        else:
            events.append((x1[i], 1, i))
    events.sort()
    for x, kind, i in events:
        if kind == 1:
            left = bisect.bisect_left(heights, y1[i])
            right = bisect.bisect_right(heights, y2[i]) - 1
            if left <= right:
                take(1, 0, size - 1, left, right, i)  # viz: beam
        else:
            change(1, 0, size - 1, bisect.bisect_left(heights, y1[i]), i if kind == 0 else -1)  # viz: flat
    return meetings - merged


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    nums = [int(t) for t in data[1:]]
    print(sealed_patches(n, nums[0::4], nums[1::4], nums[2::4], nums[3::4]))


main()
