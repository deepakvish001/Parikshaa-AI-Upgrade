import sys


def suffix_array(s):
    n = len(s)
    rank = [ord(c) for c in s]
    order = list(range(n))
    step = 1
    while True:
        key = [rank[i] * 100001 + (rank[i + step] + 1 if i + step < n else 0) for i in range(n)]
        order.sort(key=key.__getitem__)
        fresh = [0] * n
        last, value = key[order[0]], 0
        for p in order:
            if key[p] != last:
                last = key[p]
                value += 1
            fresh[p] = value
        rank = fresh
        if value == n - 1:
            return order, rank
        step *= 2


def far_echoes(s, queries):
    # queries is a list of (i, d) with i counted from 1. Return a list of lengths.
    n = len(s)
    order, rank = suffix_array(s)
    links = [[] for _ in range(n)]
    h = 0
    for p in range(n):
        if rank[p] == 0:
            h = 0
            continue
        other = order[rank[p] - 1]
        while p + h < n and other + h < n and s[p + h] == s[other + h]:
            h += 1
        links[h].append(rank[p])
        if h:
            h -= 1
    size = 2 * n - 1
    parent = list(range(size))
    depth = [0] * size
    low = [0] * size
    high = [0] * size
    for p in range(n):
        low[rank[p]] = high[rank[p]] = p
    head = list(range(n))
    top = list(range(n))

    def find(x):
        while head[x] != x:
            head[x] = head[head[x]]
            x = head[x]
        return x

    node = n
    for common in range(n - 1, -1, -1):
        for r in links[common]:
            a, b = find(r - 1), find(r)
            x, y = top[a], top[b]
            parent[x] = parent[y] = node
            depth[node] = common  # viz: join
            low[node] = min(low[x], low[y])
            high[node] = max(high[x], high[y])
            head[b] = a
            top[a] = node
            node += 1
    up = [parent]
    for _ in range(size.bit_length() - 1):
        last = up[-1]
        up.append([last[v] for v in last])
    up.reverse()
    root = size - 1
    answers = []
    for i, d in queries:
        i -= 1
        left, right = i - d, i + d
        if low[root] > left and high[root] < right:
            answers.append(0)
            continue
        best = 0
        for r in (rank[i] - 1, rank[i] + 1):
            if 0 <= r < n and abs(order[r] - i) >= d:
                j = order[r]
                k = 0
                while max(i, j) + k < n and s[i + k] == s[j + k]:
                    k += 1
                best = max(best, k)
        answers.append(best)
    return answers


def main():
    data = sys.stdin.read().split()
    s = data[0]
    q = int(data[1])
    queries = [(int(data[2 + 2 * t]), int(data[3 + 2 * t])) for t in range(q)]
    print("\n".join(map(str, far_echoes(s, queries))))


main()
