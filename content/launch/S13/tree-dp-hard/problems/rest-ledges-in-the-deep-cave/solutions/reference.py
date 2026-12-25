import sys


def least_ledges(n, k, up, cost):
    # up[i] for i = 2..n and cost[i] for i = 1..n. Return the least cost.
    size = [0] + [1] * n
    deep = [0] * (n + 1)  # chambers below v on its longest way down
    big = [0] * (n + 1)  # the child on that way
    for v in range(n, 1, -1):
        p = up[v]
        size[p] += size[v]
        if big[p] == 0 or deep[v] + 1 > deep[p]:
            deep[p] = deep[v] + 1
            big[p] = v
    pos = [0] * (n + 1)
    free = [0] * (n + 1)
    at = [0] * n
    for v in range(1, n + 1):
        p = up[v]
        if v > 1 and big[p] == v:
            pos[v] = pos[p] + 1
        elif v > 1:
            pos[v] = free[p]
            free[p] += size[v]
        free[v] = pos[v] + 1 + size[big[v]]
        at[pos[v]] = v
    gap = [0] * n
    after = [n] * n  # the next place with a gap
    first = [n] * n
    total = [0] * n
    answer = 0
    for x in range(n - 1, -1, -1):
        v = at[x]
        have, head, y = 0, n, x + 1 + size[big[v]]
        if big[v]:
            have, head = total[x + 1], first[x + 1]
        while y < x + size[v]:
            d = deep[at[y]]
            while head <= x + 1 + d:
                head = after[head]
            for j in range(d, -1, -1):
                gap[x + 1 + j] += gap[y + j]
                if gap[x + 1 + j]:
                    after[x + 1 + j] = head
                    head = x + 1 + j
            have += total[y]
            y += size[at[y]]
        extra = have - cost[v]
        while extra > 0:
            cut = min(extra, gap[head])
            gap[head] -= cut
            extra -= cut
            if gap[head] == 0:
                head = after[head]
        if extra < 0:
            gap[x] = -extra
            after[x] = head
            head = x
        total[x] = cost[v]
        if k - 1 <= deep[v]:
            old = x + k - 1
            answer += gap[old]
            total[x] -= gap[old]
            gap[old] = 0
        first[x] = head  # viz: done
    return answer


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    cost = [0] + data[2:n + 2]
    up = [0, 0] + data[n + 2:]
    print(least_ledges(n, k, up, cost))


main()
