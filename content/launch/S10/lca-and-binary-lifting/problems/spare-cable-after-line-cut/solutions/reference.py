import sys


def pole_after(n, parent, plans):
    # plans holds (x, a, b, u, v, k). Return a list with one pole (or -1) per plan.
    depth = [0] * (n + 1)
    for i in range(2, n + 1):
        depth[i] = depth[parent[i]] + 1
    up = [[1, 1] + parent[2:]]
    for k in range(1, n.bit_length()):
        jump = up[-1]
        up.append([jump[p] for p in jump])

    def climb(node, steps):
        level = 0
        while steps:
            if steps & 1:
                node = up[level][node]
            steps >>= 1
            level += 1
        return node

    def meet(a, b):
        if depth[a] < depth[b]:
            a, b = b, a
        a = climb(a, depth[a] - depth[b])
        if a == b:
            return a
        for jump in reversed(up):
            if jump[a] != jump[b]:
                a, b = jump[a], jump[b]
        return parent[a]

    def below(node, x):
        return depth[node] >= depth[x] and climb(node, depth[node] - depth[x]) == x

    def walk(s, t, k):
        top = meet(s, t)
        first = depth[s] - depth[top]
        length = first + depth[t] - depth[top]
        if k > length:
            return -1
        if k <= first:
            return climb(s, k)
        return climb(t, length - k)

    answers = []
    for x, a, b, u, v, k in plans:
        side_u = below(u, x)
        if side_u == below(v, x):
            answer = walk(u, v, k)
        elif below(a, x) == below(b, x):
            answer = -1
        else:
            near, far = (a, b) if below(a, x) == side_u else (b, a)
            first = depth[u] + depth[near] - 2 * depth[meet(u, near)]
            if k <= first:
                answer = walk(u, near, k)
            else:
                answer = walk(far, v, k - first - 1)
        answers.append(answer)  # viz: plan
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    rest = data[n + 1:]
    plans = [rest[6 * i:6 * i + 6] for i in range(q)]
    print("\n".join(map(str, pole_after(n, parent, plans))))


main()
