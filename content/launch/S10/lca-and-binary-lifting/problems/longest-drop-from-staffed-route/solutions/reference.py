import sys


def longest_reach(n, parent, length, a, b):
    # parent[i], length[i] belong to the line above pole i (i = 2..n). Return a list, one number per plan.
    first = [0] * (n + 1)
    second = [0] * (n + 1)
    third = [0] * (n + 1)
    first_child = [0] * (n + 1)
    second_child = [0] * (n + 1)
    for v in range(n, 1, -1):
        p = parent[v]
        reach = first[v] + length[v]
        if reach > first[p]:  # viz: branch
            third[p], second[p], second_child[p] = second[p], first[p], first_child[p]
            first[p], first_child[p] = reach, v
        elif reach > second[p]:
            third[p], second[p], second_child[p] = second[p], reach, v
        elif reach > third[p]:
            third[p] = reach
    depth = [0] * (n + 1)
    above = [0] * (n + 1)
    side = [0] * (n + 1)
    for v in range(2, n + 1):
        p = parent[v]
        depth[v] = depth[p] + 1
        side[v] = second[p] if first_child[p] == v else first[p]
        above[v] = length[v] + max(above[p], side[v])
    jump = [[1] + parent[1:]]
    jump[0][1] = 1
    most = [side]
    for _ in range(14):
        j, m = jump[-1], most[-1]
        jump.append([j[x] for x in j])
        most.append([x if x > m[y] else m[y] for x, y in zip(m, j)])

    def climb(x, steps):
        best, bit = 0, 0
        while steps:
            if steps & 1:
                if most[bit][x] > best:
                    best = most[bit][x]
                x = jump[bit][x]
            steps >>= 1
            bit += 1
        return x, best

    def meet(x, y):
        if depth[x] < depth[y]:
            x, y = y, x
        x = climb(x, depth[x] - depth[y])[0]
        if x == y:
            return x
        for level in reversed(jump):
            if level[x] != level[y]:
                x, y = level[x], level[y]
        return jump[0][x]

    answer = []
    for x, y in zip(a, b):
        top = meet(x, y)
        best = above[top]
        used = []
        for end in (x, y):
            if end != top:
                child, along = climb(end, depth[end] - depth[top] - 1)
                best = max(best, along, first[end])
                used.append(child)
        if first_child[top] not in used:
            best = max(best, first[top])
        elif second_child[top] not in used:
            best = max(best, second[top])
        else:
            best = max(best, third[top])
        answer.append(best)
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    length = [0, 0] + data[n + 1:2 * n]
    rest = data[2 * n:]
    print(*longest_reach(n, parent, length, rest[0::2], rest[1::2]), sep="\n")


main()
