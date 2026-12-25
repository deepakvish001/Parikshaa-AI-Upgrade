import sys
import bisect


def count_pulses(n, to, vs, ks):
    # to[i] for i = 1..n; question j is (vs[j], ks[j]). Return all the answers.
    waiting = [0] * (n + 1)
    for i in range(1, n + 1):
        waiting[to[i]] += 1
    order = [i for i in range(1, n + 1) if waiting[i] == 0]
    for v in order:
        waiting[to[v]] -= 1
        if waiting[to[v]] == 0:
            order.append(to[v])
    loop_len = [0] * (n + 1)
    place = [0] * (n + 1)
    base = [0] * (n + 1)
    classes = 0
    roots = []
    for s in range(1, n + 1):
        if waiting[s] and not loop_len[s]:
            ring = [s]
            x = to[s]
            while x != s:
                ring.append(x)
                x = to[x]
            for i, x in enumerate(ring):
                loop_len[x], place[x], base[x] = len(ring), i, classes
                roots.append(x)
            classes += len(ring)
    depth = [0] * (n + 1)
    root = list(range(n + 1))
    size = [1] * (n + 1)
    children = [[] for _ in range(n + 1)]
    for v in order:
        size[to[v]] += size[v]
        children[to[v]].append(v)
    for v in reversed(order):
        w = to[v]
        depth[v] = depth[w] + 1  # viz: depth
        root[v] = root[w]
    tin = [0] * (n + 1)
    at_depth = [[] for _ in range(n + 1)]
    stack = roots[:]
    timer = 0
    while stack:
        v = stack.pop()
        tin[v] = timer
        at_depth[depth[v]].append(timer)
        timer += 1
        stack.extend(children[v])
    group = [[] for _ in range(classes)]
    for v in sorted(range(1, n + 1), key=depth.__getitem__):
        r = root[v]
        group[base[r] + (place[r] - depth[v]) % loop_len[r]].append(depth[v])
    answer = []
    for v, k in zip(vs, ks):
        if loop_len[v]:
            g = group[base[v] + (place[v] - k) % loop_len[v]]
            answer.append(bisect.bisect_right(g, k))
        elif depth[v] + k < n:
            level = at_depth[depth[v] + k]
            low = bisect.bisect_left(level, tin[v])
            answer.append(bisect.bisect_left(level, tin[v] + size[v]) - low)
        else:
            answer.append(0)
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    to = [0] + data[2:n + 2]
    print(*count_pulses(n, to, data[n + 2::2], data[n + 3::2]), sep="\n")


main()
