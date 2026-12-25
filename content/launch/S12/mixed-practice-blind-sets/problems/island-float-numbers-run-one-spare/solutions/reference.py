import sys


def longest_runs(n, a, parent):
    # a[i] and parent[i] are for island i, 1-indexed. Return the list of n answers.
    values = sorted(set(a[1:]))
    m = len(values)
    where = {value: i for i, value in enumerate(values)}
    size = [1] * (n + 1)
    heavy = [0] * (n + 1)
    for v in range(n, 1, -1):
        p = parent[v]
        size[p] += size[v]
        if not heavy[p] or size[v] > size[heavy[p]]:
            heavy[p] = v
    enter = [0] * (n + 1)
    free = [0] * (n + 1)
    order = [0] * n
    children = [[] for _ in range(n + 1)]
    free[1] = 1
    order[0] = 1
    for v in range(2, n + 1):
        p = parent[v]
        children[p].append(v)
        enter[v] = free[p]
        free[p] += size[v]
        free[v] = enter[v] + 1
        order[enter[v]] = v
    present = [False] * m
    other = [0] * m
    answer = [0] * (n + 1)
    best = 0
    stack = [(1, True, False)]
    while stack:
        v, keep, ready = stack.pop()
        if not ready:
            stack.append((v, keep, True))
            big = heavy[v]
            if big:
                stack.append((big, True, False))
            for child in children[v]:
                if child != big:
                    stack.append((child, False, False))
            continue
        start, stop = enter[v], enter[v] + size[v]
        skip_from = skip_to = start
        if heavy[v]:
            skip_from = enter[heavy[v]]
            skip_to = skip_from + size[heavy[v]]
        for part in (range(start, skip_from), range(skip_to, stop)):
            for at in part:
                i = where[a[order[at]]]
                if present[i]:
                    continue
                present[i] = True
                left = right = i
                if i and present[i - 1] and values[i - 1] == values[i] - 1:
                    left = other[i - 1]
                if i + 1 < m and present[i + 1] and values[i + 1] == values[i] + 1:
                    right = other[i + 1]
                other[left] = right
                other[right] = left
                found = values[right] - values[left] + 2
                up = right + 1
                if up < m and values[up] == values[right] + 1:
                    up += 1
                if up < m and present[up] and values[up] == values[right] + 2:
                    found = values[other[up]] - values[left] + 1
                down = left - 1
                if down >= 0 and values[down] == values[left] - 1:
                    down -= 1
                if down >= 0 and present[down] and values[down] == values[left] - 2:
                    found = max(found, values[right] - values[other[down]] + 1)
                if found > best:
                    best = found  # viz: grow
        answer[v] = best  # viz: island
        if not keep:
            for at in range(start, stop):
                present[where[a[order[at]]]] = False
            best = 0
    return answer[1:]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [0] + [int(x) for x in data[1:n + 1]]
    parent = [0, 0] + [int(x) for x in data[n + 1:]]
    print(*longest_runs(n, a, parent))


main()
