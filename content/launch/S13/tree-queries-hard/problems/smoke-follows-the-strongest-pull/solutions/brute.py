import sys


def solve(n, p, a, ops):
    dug = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        dug[p[v]].append(v)
    pull = a[:]
    answers = []
    for op in ops:
        if op[0] == 1:
            u, v = op[1], op[2]
            while u != v:
                if u > v:
                    pull[u] += op[3]
                    u = p[u]
                else:
                    pull[v] += op[3]
                    v = p[v]
            pull[u] += op[3]
        elif op[0] == 2:
            todo = [op[1]]
            while todo:
                v = todo.pop()
                pull[v] += op[2]
                todo += dug[v]
        else:
            v = op[1]
            while dug[v]:
                v = max(dug[v], key=lambda c: (pull[c], -c))
            answers.append(v)
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    p = [0, 0] + data[2:n + 1]
    at = n + 1
    a = [0] + data[at:at + n]
    at += n
    need = (0, 4, 3, 2)  # how many numbers a line of each kind has
    ops = []
    for _ in range(q):
        ops.append(data[at:at + need[data[at]]])
        at += need[data[at]]
    print("\n".join(map(str, solve(n, p, a, ops))))


main()
