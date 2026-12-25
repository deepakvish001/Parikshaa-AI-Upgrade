import sys


def common_cable_sum(n, parent, length, route):
    # parent[i], length[i] describe the line above pole i (i = 2..n). Return the sum.
    depth = [0] * (n + 1)
    far = [0] * (n + 1)
    for i in range(2, n + 1):
        depth[i] = depth[parent[i]] + 1
        far[i] = far[parent[i]] + length[i]
    up = [[1, 1] + parent[2:]]
    for k in range(1, n.bit_length()):
        jump = up[-1]
        up.append([jump[p] for p in jump])

    def meet(a, b):
        if depth[a] < depth[b]:
            a, b = b, a
        gap = depth[a] - depth[b]
        k = 0
        while gap:
            if gap & 1:
                a = up[k][a]
            gap >>= 1
            k += 1
        if a == b:
            return a
        for jump in reversed(up):
            if jump[a] != jump[b]:
                a, b = jump[a], jump[b]
        return parent[a]

    total = sum(far[x] for x in route[:1])
    stack = []
    running = 0
    for j in range(1, len(route)):
        value = far[meet(route[j - 1], route[j])]
        width = 1
        while stack and stack[-1][0] >= value:
            old, many = stack.pop()
            running -= old * many
            width += many
        stack.append((value, width))
        running += value * width
        total += running  # viz: add
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    length = [0, 0] + data[n + 1:2 * n]
    route = data[-m:]
    print(common_cable_sum(n, parent, length, route))


main()
