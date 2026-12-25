import sys


def worst_trips(n, u, v):
    # Road i joins u[i] and v[i]. Return a list of n - 1 answers, one for each road.
    adj = [[] for _ in range(n + 1)]
    for a, b in zip(u, v):
        adj[a].append(b)
        adj[b].append(a)
    parent = [0] * (n + 1)
    order = [1]
    for x in order:
        for y in adj[x]:
            if y != parent[x]:
                parent[y] = x
                order.append(y)
    arm = [[(0, 0)] * 3 for _ in range(n + 1)]
    inner = [[(0, 0)] * 2 for _ in range(n + 1)]
    height = [0] * (n + 1)
    long_in = [0] * (n + 1)
    for c in reversed(order[1:]):
        p = parent[c]
        long_in[c] = max(inner[c][0][0], arm[c][0][0] + arm[c][1][0])
        height[c] = arm[c][0][0]
        arm[p] = sorted(arm[p] + [(height[c] + 1, c)], reverse=True)[:3]  # viz: below
        inner[p] = sorted(inner[p] + [(long_in[c], c)], reverse=True)[:2]
    up_arm = [0] * (n + 1)
    up_long = [0] * (n + 1)
    for c in order[1:]:
        p = parent[c]
        first, second = [value for value, child in arm[p] if child != c][:2]
        if up_arm[p] > first:
            first, second = up_arm[p], first
        elif up_arm[p] > second:
            second = up_arm[p]
        up_arm[c] = first + 1
        other = inner[p][0][0] if inner[p][0][1] != c else inner[p][1][0]
        up_long[c] = max(up_long[p], other, first + second)  # viz: above
    answer = []
    for a, b in zip(u, v):
        c = a if parent[a] == b else b
        one, two = long_in[c], up_long[c]
        answer.append(max(one, two, (one + 1) // 2 + (two + 1) // 2 + 1))
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*worst_trips(data[0], data[1::2], data[2::2]))


main()
