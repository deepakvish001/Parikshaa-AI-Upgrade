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


def solve(n, p, a, ops):
    a = a[:]
    answers = []
    for op in ops:
        if op[0] == 1:
            a[op[1]] = op[2]
        else:
            best = None
            for cave in range(1, n + 1):
                last = max(a[i] + len(path(p, i, cave)) - 1 for i in range(op[1], op[2] + 1))
                if best is None or last < best:
                    best = last
            answers.append(best)
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    p = [0, 0] + data[2:n + 1]
    at = n + 1
    a = [0] + data[at:at + n]
    at += n
    need = (0, 3, 3)  # how many numbers a line of each kind has
    ops = []
    for _ in range(q):
        ops.append(data[at:at + need[data[at]]])
        at += need[data[at]]
    print("\n".join(map(str, solve(n, p, a, ops))))


main()
