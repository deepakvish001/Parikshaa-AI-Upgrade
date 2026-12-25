import sys
from bisect import bisect_right, insort


def count_pairs(n, r, edges):
    # r[i] is the reach of the scout at camp i (r[0] is unused). edges holds (u, v, w).
    near = [[] for _ in range(n + 1)]
    for u, v, w in edges:
        near[u].append((v, w))
        near[v].append((u, w))
    gone = [False] * (n + 1)
    size = [0] * (n + 1)

    def paired(group):
        group.sort(reverse=True)
        seen, total = [], 0
        for reach, d in group:
            found = bisect_right(seen, reach - d - 1)
            total += found
            insort(seen, d)  # viz: meet
        return total

    answer = 0
    roots = [1]
    while roots:
        root = roots.pop()
        order, up = [root], {root: 0}
        for at in order:
            for to, _ in near[at]:
                if to != up[at] and not gone[to]:
                    up[to] = at
                    order.append(to)
        for at in order:
            size[at] = 1
        for at in reversed(order[1:]):
            size[up[at]] += size[at]
        total = len(order)
        middle = root
        for at in reversed(order):
            if size[at] * 2 >= total:
                middle = at
                break
        gone[middle] = True
        whole = [(r[middle], 0)]
        for first, length in near[middle]:
            if gone[first]:
                continue
            part = []
            stack = [(first, middle, length)]
            while stack:
                at, back, d = stack.pop()
                part.append((r[at], d))
                for to, w in near[at]:
                    if to != back and not gone[to]:
                        stack.append((to, at, d + w))
            whole += part
            answer -= paired(part)
            roots.append(first)
        answer += paired(whole)
    return answer


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    r = [0] + [int(x) for x in data[1:n + 1]]
    edges = [(int(data[k]), int(data[k + 1]), int(data[k + 2])) for k in range(n + 1, len(data), 3)]
    print(count_pairs(n, r, edges))


main()
