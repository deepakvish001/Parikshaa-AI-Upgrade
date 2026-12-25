import sys


def solve(n, p, ops):
    def tunnels(u, v):
        while u != v:
            if u < v:
                u, v = v, u
            yield u
            u = p[u]

    ropes = {}
    answers = []
    for i, op in enumerate(ops, 1):
        if op[0] == 1:
            ropes[i] = (op[1], op[2])
        elif op[0] == 2:
            del ropes[op[1]]
        else:
            way = set(tunnels(op[1], op[2]))
            answers.append(sum(any(t in way for t in tunnels(u, v)) for u, v in ropes.values()))
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    p = [0, 0] + data[2:n + 1]
    at = n + 1
    need = (0, 3, 2, 3)  # how many numbers a line of each kind has
    ops = []
    for _ in range(q):
        ops.append(data[at:at + need[data[at]]])
        at += need[data[at]]
    print("\n".join(map(str, solve(n, p, ops))))


main()
