import sys


def path(p, u, v):
    # the caves from u to v, in this order; the larger number is never above the smaller one
    left, right = [u], [v]
    while left[-1] != right[-1]:
        if left[-1] > right[-1]:
            left.append(p[left[-1]])
        else:
            right.append(p[right[-1]])
    return left + right[-2::-1]


def solve(n, p, ops):
    miners, depth = [0] * (n + 1), [0] * (n + 1)
    for v in range(2, n + 1):
        depth[v] = depth[p[v]] + 1
    answers = []
    for op in ops:
        if op[0] == 1:
            for cave in path(p, op[1], op[2]):
                miners[cave] += op[3]
        elif op[0] == 2:
            for cave in range(op[1], n + 1):
                up = cave
                while up > op[1]:
                    up = p[up]
                if up == op[1]:
                    miners[cave] += op[2]
        else:
            best = None
            for room in range(1, n + 1):
                walk = sum(miners[c] * (len(path(p, c, room)) - 1) for c in range(1, n + 1) if miners[c] > 0)
                if best is None or (walk, depth[room]) < best[:2]:
                    best = (walk, depth[room], room)
            answers.append(best[2])
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    p = [0, 0] + data[2:n + 1]
    at = n + 1
    need = (0, 4, 3, 1)  # how many numbers a line of each kind has
    ops = []
    for _ in range(q):
        ops.append(data[at:at + need[data[at]]])
        at += need[data[at]]
    print("\n".join(map(str, solve(n, p, ops))))


main()
