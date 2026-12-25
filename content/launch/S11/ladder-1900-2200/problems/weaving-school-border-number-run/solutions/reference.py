import sys


def longest_runs(n, parent, design):
    # parent[i] and design[i] are for weaver i, 1..n. Return the n answers in order.
    size = [1] * (n + 1)
    heavy = [0] * (n + 1)
    for v in range(n, 1, -1):
        p = parent[v]
        size[p] += size[v]
        if not heavy[p] or size[v] > size[heavy[p]]:
            heavy[p] = v
    place = [0] * (n + 1)
    free = [0] * (n + 1)
    order = [0] * n
    place[1] = 0
    free[1] = 1
    order[0] = 1
    for v in range(2, n + 1):
        place[v] = free[parent[v]]
        free[parent[v]] += size[v]
        free[v] = place[v] + 1
        order[place[v]] = v
    length = [0] * (n + 2)
    present = [False] * (n + 2)
    answer = [0] * (n + 1)

    for head in range(1, n + 1):
        if head > 1 and heavy[parent[head]] == head:
            continue
        chain = []
        v = head
        while v:
            chain.append(v)
            v = heavy[v]
        best = 0
        done_from, done_to = 0, 0
        for v in reversed(chain):
            start, end = place[v], place[v] + size[v]
            if done_to:
                rest = order[start:done_from] + order[done_to:end]
            else:
                rest = order[start:end]
            done_from, done_to = start, end
            for u in rest:
                x = design[u]
                if not present[x]:
                    present[x] = True
                    left, right = length[x - 1], length[x + 1]
                    joined = left + right + 1
                    length[x] = length[x - left] = length[x + right] = joined  # viz: join
                    if joined > best:
                        best = joined
            answer[v] = best  # viz: keep
        for u in order[done_from:done_to]:
            present[design[u]] = False
            length[design[u]] = 0
    return answer[1:]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    design = [0] + data[1:n + 1]
    parent = [0, 0] + data[n + 1:]
    print(*longest_runs(n, parent, design))


main()
