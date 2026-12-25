import sys


def first_circles(n, parent):
    degree = [0] * (n + 1)
    for v in range(2, n + 1):
        degree[v] += 1
        degree[parent[v]] += 1
    ends = [0] * (n + 1)
    for v in range(1, n + 1):
        near_end = degree[parent[v]] == 1 if v > 1 else False
        ends[v] += near_end
        if v > 1 and degree[v] == 1:
            ends[parent[v]] += 1
    crowded = [v for v in range(1, n + 1) if ends[v] > 1]
    answer = 0
    for v in range(1, n + 1):
        ok = len(crowded) <= 2
        for u in crowded:
            if u != v:
                left = ends[u]
                if degree[v] == 1 and v > 1 and parent[v] == u or degree[v] == 1 and u > 1 and parent[u] == v:
                    left -= 1
                if left > 1:
                    ok = False
                    break
        answer += ok
    return answer


data = [int(x) for x in sys.stdin.read().split()]
print(first_circles(data[0], [0, 0] + data[1:data[0]]))
