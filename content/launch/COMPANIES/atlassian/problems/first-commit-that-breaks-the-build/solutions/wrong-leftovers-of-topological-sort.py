import sys


def groups(n, k, u, v):
    graph = [[] for _ in range(n + 1)]
    for i in range(k):
        graph[u[i]].append(v[i])
    order = [0] * (n + 1)
    low = [0] * (n + 1)
    comp = [0] * (n + 1)
    stack = []
    timer = found = 0
    for root in range(1, n + 1):
        if order[root]:
            continue
        timer += 1
        order[root] = low[root] = timer
        stack.append(root)
        todo = [(root, iter(graph[root]))]
        while todo:
            x, rest = todo[-1]
            for y in rest:
                if not order[y]:
                    timer += 1
                    order[y] = low[y] = timer
                    stack.append(y)
                    todo.append((y, iter(graph[y])))
                    break
                if not comp[y] and order[y] < low[x]:
                    low[x] = order[y]
            else:
                todo.pop()
                if todo and low[x] < low[todo[-1][0]]:
                    low[todo[-1][0]] = low[x]
                if low[x] == order[x]:
                    found += 1
                    while True:
                        y = stack.pop()
                        comp[y] = found
                        if y == x:
                            break
    return comp


def first_break(n, m, u, v, t):
    # Commit i (0-based here) adds u[i] -> v[i] of type t[i]. Return the 1-based commit, or 0.
    low, high = 1, m + 1  # viz: begin
    while low < high:
        mid = (low + high) // 2
        need = [0] * (n + 1)
        out = [[] for _ in range(n + 1)]
        for i in range(mid):
            out[u[i]].append(v[i])
            need[v[i]] += 1
        todo = [x for x in range(1, n + 1) if not need[x]]
        for x in todo:
            for y in out[x]:
                need[y] -= 1
                if not need[y]:
                    todo.append(y)
        comp = [0 if need[x] else x for x in range(n + 1)]
        bad = any(t[i] and comp[u[i]] == comp[v[i]] for i in range(mid))  # viz: test
        if bad:
            high = mid
        else:
            low = mid + 1
    return low if low <= m else 0


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    print(first_break(n, m, data[2::3], data[3::3], data[4::3]))


main()
