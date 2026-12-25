import sys


def build_reach(n, parent):
    # Ruins are 0..n-1; the middle of the tunnel above ruin v is node n + v. Distances count half tunnels.
    # chain[u]: for each centre whose piece holds u, (counts of the piece, counts of u's branch or None, distance)
    beside = [[] for _ in range(2 * n)]
    for v in range(1, n):
        for a, b in ((v, n + v), (n + v, parent[v])):
            beside[a].append(b)
            beside[b].append(a)
    chain = [[] for _ in range(2 * n)]
    gone = [False] * (2 * n)
    size = [0] * (2 * n)
    todo = [0]
    while todo:
        order = [(todo.pop(), -1)]
        for u, back in order:
            size[u] = 1
            for v in beside[u]:
                if v != back and not gone[v]:
                    order.append((v, u))
        centre = order[0][0]
        for u, back in reversed(order):
            if 2 * size[u] >= len(order):
                centre = u
                break
            size[back] += size[u]
        counts = [1 if centre < n else 0]
        chain[centre].append((counts, None, 0))
        gone[centre] = True
        for start in beside[centre]:
            if gone[start]:
                continue
            todo.append(start)
            branch = [0]
            ring = [(start, centre)]
            dist = 0
            while ring:
                dist += 1
                branch.append(0)
                after = []
                for u, back in ring:
                    if u < n:
                        branch[dist] += 1
                    chain[u].append((counts, branch, dist))
                    for v in beside[u]:
                        if v != back and not gone[v]:
                            after.append((v, u))
                ring = after
            if len(counts) < len(branch):
                counts.extend([0] * (len(branch) - len(counts)))
            for d, many in enumerate(branch):
                counts[d] += many
            for d in range(1, len(branch)):
                branch[d] += branch[d - 1]
        for d in range(1, len(counts)):
            counts[d] += counts[d - 1]
    return chain


def within(chain, u, far):
    # how many ruins are at most `far` half tunnels from node u
    found = 0
    for counts, branch, dist in chain[u]:
        rest = far - dist
        if rest >= 0:
            found += counts[rest] if rest < len(counts) else counts[-1]
            if branch is not None:
                found -= branch[rest] if rest < len(branch) else branch[-1]
    return found


def safe_ruins(n, tunnels, nights):
    # tunnels: pairs of ruins 1..n; nights: lists of pairs (ruin, reach). Return the list of answers.
    beside = [[] for _ in range(n + 1)]
    for u, v in tunnels:
        beside[u].append(v)
        beside[v].append(u)
    order = [1]
    up = [0] * (n + 1)
    size = [1] * (n + 1)
    for u in order:
        for v in beside[u]:
            if v != up[u]:
                up[v] = u
                order.append(v)
    for u in reversed(order):
        size[up[u]] += size[u]
    # new numbers in a walk that takes the largest child first: a heavy path has numbers in a row
    number = [0] * (n + 1)
    parent, depth, top = [-1] * n, [0] * n, [0] * n
    for u in order:
        a = number[u]
        now = a + 1
        for v in sorted((v for v in beside[u] if v != up[u]), key=lambda v: -size[v]):
            number[v] = now
            parent[now] = a
            depth[now] = depth[a] + 1
            top[now] = top[a] if now == a + 1 else now
            now += size[v]
    chain = build_reach(n, parent)

    def meet(u, v):
        while top[u] != top[v]:
            if top[u] < top[v]:
                u, v = v, u
            u = parent[top[u]]
        return min(u, v)

    def climb(v, half):
        # the node `half` half tunnels above ruin v
        steps = half // 2
        while v - top[v] < steps:
            steps -= v - top[v] + 1
            v = parent[top[v]]
        return v - steps + (n if half % 2 else 0)

    def common(one, two):
        # the common part of two neighbourhoods (centre, reach in half tunnels); reach -1: nothing
        a, ra = one
        b, rb = two
        if ra < 0 or rb < 0:
            return 0, -1
        u, half_a = (a, 0) if a < n else (a - n, 1)
        v, half_b = (b, 0) if b < n else (b - n, 1)
        deep_a = 2 * depth[u] - half_a
        deep_b = 2 * depth[v] - half_b
        high = min(2 * depth[meet(u, v)], deep_a, deep_b)
        gap = deep_a + deep_b - 2 * high
        if gap > ra + rb:
            return 0, -1
        if ra >= gap + rb:
            return two
        if rb >= gap + ra:
            return one
        steps = (gap + ra - rb) // 2  # from a towards b
        if steps <= deep_a - high:
            centre = climb(u, steps + half_a)
        else:
            centre = climb(v, gap - steps + half_b)
        return centre, (ra + rb - gap) // 2

    answers = []
    for camps in nights:
        parts = [(number[c], 2 * r) for c, r in camps]
        k = len(parts)
        after = [(0, 4 * n)] * (k + 1)  # common part of the camps i, i + 1, ...
        for i in range(k - 1, 0, -1):
            after[i] = common(parts[i], after[i + 1])
        before = (0, 4 * n)
        found = 0
        for i in range(k):
            centre, reach = common(before, after[i + 1])
            found += within(chain, centre, reach)  # viz: camp
            before = common(before, parts[i])
        answers.append(found - (k - 1) * within(chain, *before))
    return answers


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, q = data[0], data[1]
    at = 2 * n
    tunnels = list(zip(data[2:at:2], data[3:at:2]))
    nights = []
    for _ in range(q):
        end = at + 1 + 2 * data[at]
        nights.append(list(zip(data[at + 1 : end : 2], data[at + 2 : end : 2])))
        at = end
    print("\n".join(map(str, safe_ruins(n, tunnels, nights))))


main()
