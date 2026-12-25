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
    add, limit = [0] * (n + 1), [None] * (n + 1)
    answers = []
    for op in ops:
        if op[0] == 1:
            for cave in path(p, op[1], op[2]):
                add[cave], limit[cave] = op[3], op[4]
        else:
            load, thrown = op[3], 0
            for cave in path(p, op[1], op[2]):
                if limit[cave] is not None:
                    load += add[cave]
                    if load > limit[cave]:
                        thrown += load - limit[cave]
                        load = limit[cave]
            answers.append(thrown)
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    p = [0, 0] + data[2:n + 1]
    at = n + 1
    need = (0, 5, 4)  # how many numbers a line of each kind has
    ops = []
    for _ in range(q):
        ops.append(data[at:at + need[data[at]]])
        at += need[data[at]]
    print("\n".join(map(str, solve(n, p, ops))))


main()
