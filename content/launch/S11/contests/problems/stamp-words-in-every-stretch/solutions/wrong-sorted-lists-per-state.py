import sys


def count_words(n, k, s):
    # Return the number of different words that are inside every stretch of k letters.
    edges = [{}]
    link = [-1]
    length = [0]
    prefix = []
    last = 0
    for ch in s:
        cur = len(length)
        edges.append({})
        length.append(length[last] + 1)
        link.append(0)
        p = last
        while p >= 0 and ch not in edges[p]:
            edges[p][ch] = cur
            p = link[p]
        if p >= 0:
            q = edges[p][ch]
            if length[q] == length[p] + 1:
                link[cur] = q
            else:
                clone = len(length)
                edges.append(dict(edges[q]))
                length.append(length[p] + 1)
                link.append(link[q])
                while p >= 0 and edges[p].get(ch) == q:
                    edges[p][ch] = clone
                    p = link[p]
                link[q] = link[cur] = clone
        last = cur
        prefix.append(cur)

    left, right = [0], [0]
    first, final, gap = [0], [0], [0]

    def pull(node):
        a, b = left[node], right[node]
        if a and b:
            first[node] = first[a]
            final[node] = final[b]
            gap[node] = max(gap[a], gap[b], first[b] - final[a])
        else:
            c = a or b
            first[node], final[node], gap[node] = first[c], final[c], gap[c]

    def single(lo, hi, pos):
        node = len(left)
        left.append(0)
        right.append(0)
        first.append(pos)
        final.append(pos)
        gap.append(0)
        if lo < hi:
            mid = (lo + hi) // 2
            if pos <= mid:
                left[node] = single(lo, mid, pos)
            else:
                right[node] = single(mid + 1, hi, pos)
        return node

    def merge(a, b):
        if not a:
            return b
        if not b:
            return a
        if left[a] or right[a]:
            left[a] = merge(left[a], left[b])
            right[a] = merge(right[a], right[b])
            pull(a)
        return a

    states = len(length)
    ends = [[] for _ in range(states)]
    for pos, v in enumerate(prefix, 1):
        ends[v].append(pos)
    slow = 0
    order = sorted(range(1, states), key=lambda v: -length[v])
    for v in order:
        here = sorted(ends[v])
        widest = 0
        for i in range(1, len(here)):
            if here[i] - here[i - 1] > widest:
                widest = here[i] - here[i - 1]
        shortest = length[link[v]] + 1
        longest = min(length[v], k - widest + 1, here[-1] - n + k)
        if here[0] <= k and longest >= shortest:
            slow += longest - shortest + 1
        ends[link[v]] += here
        ends[v] = None
    return slow
    tree = [0] * states
    for pos, v in enumerate(prefix, 1):
        tree[v] = single(1, n, pos)
    buckets = [[] for _ in range(n + 1)]
    for v in range(1, states):
        buckets[length[v]].append(v)
    total = 0
    for size in range(n, 0, -1):
        for v in buckets[size]:
            t = tree[v]
            shortest = length[link[v]] + 1
            longest = min(size, k - gap[t] + 1, final[t] - n + k)
            if first[t] <= k and longest >= shortest:
                total += longest - shortest + 1
            up = link[v]
            tree[up] = merge(tree[up], t)  # viz: state
    return total


def main():
    data = sys.stdin.read().split()
    print(count_words(int(data[0]), int(data[1]), data[2]))


main()
