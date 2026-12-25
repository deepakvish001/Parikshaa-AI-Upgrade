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
    joined = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        joined[v].append(p[v])
        joined[p[v]].append(v)
    dust = [0] * (n + 1)
    answers = []
    for op in ops:
        route = path(p, op[1], op[2])
        if op[0] == 1:
            drilled = set(route)
            for cave in route:
                dust[cave] = 0
                for side in joined[cave]:
                    if side not in drilled:
                        dust[side] += op[3]
        else:
            answers.append(sum(dust[cave] for cave in route))
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    p = [0, 0] + data[2:n + 1]
    at = n + 1
    need = (0, 4, 3)  # how many numbers a line of each kind has
    ops = []
    for _ in range(q):
        ops.append(data[at:at + need[data[at]]])
        at += need[data[at]]
    print("\n".join(map(str, solve(n, p, ops))))


main()
