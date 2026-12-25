import sys
from bisect import bisect_left, insort


def balanced_paths(n, w, links):
    # w[i] is the weight of bead i + 1; links holds pairs (u, v). Return the count.
    near = [[] for _ in range(n + 1)]
    for u, v in links:
        near[u].append(v)
        near[v].append(u)
    weight = [0] + w
    removed = [False] * (n + 1)
    parent = [0] * (n + 1)
    size = [0] * (n + 1)

    def pairs(items, middle):
        items.sort()
        sums = []
        found = 0
        for most, total in items:
            least = 2 * most + middle - total + 1
            found += len(sums) - bisect_left(sums, least)
            insort(sums, total)
        return found

    answer = 0
    todo = [1]
    while todo:
        start = todo.pop()
        parent[start] = 0
        order = [start]
        for v in order:
            for x in near[v]:
                if x != parent[v] and not removed[x]:
                    parent[x] = v
                    order.append(x)
        for v in order:
            size[v] = 1
        middle = 0
        for v in reversed(order):
            if not middle and 2 * size[v] >= len(order):
                middle = v
            if parent[v]:
                size[parent[v]] += size[v]
        removed[middle] = True
        own = weight[middle]
        everything = [(own, own)]
        for first in near[middle]:
            if removed[first]:
                continue
            branch = [(first, middle, max(own, weight[first]), own + weight[first])]
            for v, up, most, total in branch:
                for x in near[v]:
                    if x != up and not removed[x]:
                        branch.append((x, v, max(most, weight[x]), total + weight[x]))
            items = [(most, total) for v, up, most, total in branch]
            everything += items
            answer -= pairs(items, own)
            todo.append(first)
        answer += pairs(everything, own)  # viz: middle
    return answer


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    w = data[1:n + 1]
    links = list(zip(data[n + 1::2], data[n + 2::2]))
    print(balanced_paths(n, w, links))


main()
