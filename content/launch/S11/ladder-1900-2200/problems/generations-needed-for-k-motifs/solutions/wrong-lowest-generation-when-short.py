import sys


def generations_needed(n, teacher, motif, questions):
    # teacher[i] and motif[i] are for weaver i, 1..n. questions holds (v, k).
    size = [1] * (n + 1)
    heavy = [0] * (n + 1)
    for v in range(n, 1, -1):
        p = teacher[v]
        size[p] += size[v]
        if not heavy[p] or size[v] > size[heavy[p]]:
            heavy[p] = v
    place = [0] * (n + 1)
    free = [0] * (n + 1)
    depth = [1] * (n + 1)
    order = [1] * n
    free[1] = 1
    for v in range(2, n + 1):
        p = teacher[v]
        depth[v] = depth[p] + 1
        place[v] = free[p]
        free[p] += size[v]
        free[v] = place[v] + 1
        order[place[v]] = v
    asked = [[] for _ in range(n + 1)]
    for j, (v, k) in enumerate(questions):
        asked[v].append((j, k))
    done = [-1] * len(questions)
    first = [0] * (n + 1)
    tree = [0] * (n + 1)
    step = 1 << (n.bit_length() - 1)

    def change(d, by):
        while d <= n:
            tree[d] += by
            d += d & -d

    for head in range(1, n + 1):
        if head > 1 and heavy[teacher[head]] == head:
            continue
        chain = []
        v = head
        while v:
            chain.append(v)
            v = heavy[v]
        kinds = done_from = done_to = 0
        for v in reversed(chain):
            start, end = place[v], place[v] + size[v]
            if done_to:
                rest = order[start:done_from] + order[done_to:end]
            else:
                rest = order[start:end]
            done_from, done_to = start, end
            for u in rest:
                c, d = motif[u], depth[u]
                if not first[c]:
                    kinds += 1
                elif d < first[c]:
                    change(first[c], -1)
                else:
                    continue
                first[c] = d
                change(d, 1)  # viz: mark
            for j, k in asked[v]:
                k = min(k, kinds)
                if True:
                    at, need, jump = 0, k, step
                    while jump:
                        if at + jump <= n and tree[at + jump] < need:
                            at += jump
                            need -= tree[at]
                        jump >>= 1
                    done[j] = at + 1 - depth[v]  # viz: find
        for u in order[done_from:done_to]:
            c = motif[u]
            if first[c]:
                change(first[c], -1)
                first[c] = 0
    return done


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    motif = [0] + data[2:n + 2]
    teacher = [0, 0] + data[n + 2:2 * n + 1]
    at = 2 * n + 1
    questions = [(data[at + 2 * j], data[at + 2 * j + 1]) for j in range(q)]
    print(*generations_needed(n, teacher, motif, questions), sep="\n")


main()
