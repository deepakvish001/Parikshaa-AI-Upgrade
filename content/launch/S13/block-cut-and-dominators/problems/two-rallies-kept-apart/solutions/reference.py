import sys
import random


def walk(n, links, root):
    # depth-first walk without recursion: visiting order, parent, visiting time
    near = [[] for _ in range(n + 1)]
    for a, b in links:
        near[a].append(b)
        near[b].append(a)
    up, tin, order, stack = [0] * (n + 1), [0] * (n + 1), [root], [root]
    tin[root] = 1
    left = [iter(x) for x in near]
    while stack:
        v = stack[-1]
        for x in left[v]:
            if not tin[x]:
                order.append(x)
                tin[x] = len(order)
                up[x] = v
                stack.append(x)
                break
        else:
            stack.pop()
    return order, up, tin


def fairest_split(n, w, links):
    # w[1..n] are the people, links is a list of pairs (a, b). Return the smallest difference or -1.
    order, up, tin = walk(n, links, 1)
    rng = random.Random(2026)
    code, crowd, cuts = [0] * (n + 1), w[:], []
    for a, b in links:
        if up[a] != b and up[b] != a:
            x = rng.getrandbits(60)
            code[a] ^= x
            code[b] ^= x
            cuts.append((x, 0))
    for v in reversed(order[1:]):
        code[up[v]] ^= code[v]
        crowd[up[v]] += crowd[v]
        cuts.append((code[v], crowd[v]))
    cuts.sort()
    below = [people for _, people in cuts]  # people below each road, 0 for a road outside the tree
    total = crowd[1]
    best, i = total, 0
    for j, (x, people) in enumerate(cuts):
        gap = total
        if x == 0:  # this road alone splits the city
            gap = abs(total - 2 * people)
        else:
            if cuts[i][0] != x:
                i = j
            while i + 1 < j and 2 * (people - below[i + 1]) >= total:
                i += 1
            for q in (i, i + 1):
                if q < j:
                    gap = min(gap, abs(total - 2 * (people - below[q])))
        best = min(best, gap)  # viz: road
    return best if best < total else -1


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    print(fairest_split(n, [0] + data[2:n + 2], list(zip(data[n + 2::2], data[n + 3::2]))))


main()
