import sys


def critical_rooms(n, corridors):
    # corridors is a list of (a, b). Return the critical rooms in increasing order.
    near = [[] for _ in range(n + 1)]
    for a, b in corridors:
        near[a].append(b)
        near[b].append(a)
    num = [0] * (n + 1)
    low = [0] * (n + 1)
    at = [0] * (n + 1)
    critical = [False] * (n + 1)
    num[1] = low[1] = clock = 1
    root_children = 0
    stack = [1]
    while stack:
        u = stack[-1]
        if at[u] < len(near[u]):
            v = near[u][at[u]]
            at[u] += 1
            if num[v] == 0:
                clock += 1
                num[v] = low[v] = clock
                stack.append(v)  # viz: enter
            elif len(stack) < 2 or v != stack[-2]:
                low[u] = min(low[u], num[v])
        else:
            stack.pop()
            if stack:
                p = stack[-1]
                low[p] = min(low[p], low[u])  # viz: leave
                if p == 1:
                    root_children += 1
                elif low[u] >= num[p]:
                    critical[p] = True
    critical[1] = root_children >= 2
    return [u for u in range(1, n + 1) if critical[u]]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    corridors = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    answer = critical_rooms(n, corridors)
    print(len(answer), *answer)


main()
