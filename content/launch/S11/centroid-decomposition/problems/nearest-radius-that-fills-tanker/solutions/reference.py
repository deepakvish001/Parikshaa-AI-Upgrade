import sys


def smallest_reach(n, a, u, v, s, need):
    adj = [[] for _ in range(n + 1)]
    for e in range(n - 1):
        adj[u[e]].append((v[e], e))
        adj[v[e]].append((u[e], e))
    gone = [False] * (n + 1)
    up = [0] * (n + 1)
    pe = [0] * (n + 1)
    size = [0] * (n + 1)

    def walk(root, parent):
        up[root] = parent
        part = [root]
        for x in part:
            for y, e in adj[x]:
                if y != up[x] and not gone[y]:
                    up[y] = x
                    pe[y] = e
                    part.append(y)
        return part

    def centre_of(part):
        for x in part:
            size[x] = 1
        for x in reversed(part):
            if 2 * size[x] >= len(part):
                return x
            size[up[x]] += size[x]
    above = [[] for _ in range(n + 1)]
    far = [0] * (n + 1)
    todo = [1]
    while todo:
        c = centre_of(walk(todo.pop(), 0))
        gone[c] = True
        far[c] = 0
        whole = [a[c]]
        mine = [(c, None, 0)]
        for b, first in adj[c]:
            if gone[b]:
                continue
            pe[b] = first
            branch = walk(b, c)
            own = [0]
            for y in branch:
                d = far[y] = far[up[y]] + 1
                if d == len(own):
                    own.append(0)
                if d == len(whole):
                    whole.append(0)
                own[d] += a[y]
                whole[d] += a[y]
            own = list(itertools.accumulate(own))
            for y in branch:
                mine.append((y, own, far[y]))
            todo.append(b)
        whole = list(itertools.accumulate(whole))
        for y, own, d in mine:
            above[y].append((whole, own, d))

    def within(at, r):
        total = 0
        for whole, own, d in above[at]:
            left = r - d
            if left >= 0:
                total += whole[left] if left < len(whole) else whole[-1]
                if own is not None:
                    total -= own[left] if left < len(own) else own[-1]
        return total

    answers = []
    for start, want in zip(s, need):
        low, high = 0, n
        while low < high:
            mid = (low + high) // 2
            water = within(start, mid)  # viz: try
            if water >= want:
                high = mid
            else:
                low = mid + 1
        answers.append(low if low < n else -1)
    return answers


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    cut = n + 2
    end = cut + 2 * (n - 1)
    print(*smallest_reach(n, [0] + d[2:cut], d[cut:end:2], d[cut + 1:end:2], d[end::2], d[end + 1::2]), sep="\n")


import itertools

main()
