import sys


def solve(n, p, ops):
    def route(u, v):
        while u != v:
            if u < v:
                u, v = v, u
            yield u
            u = p[u]
        yield u

    answers = []
    for k, op in enumerate(ops):
        if op[0] == 1:
            continue
        _, end, v, c = op
        owner, since, total = [0] * (n + 1), [0] * (n + 1), 0
        inside = [x == v for x in range(n + 1)]
        for x in range(v + 1, n + 1):
            inside[x] = inside[p[x]]
        for old in ops[:k]:
            if old[0] == 1:
                for x in route(old[2], old[3]):
                    if owner[x] == c and inside[x]:
                        total += old[1] - since[x]
                    owner[x], since[x] = old[4], old[1]
        for x in range(1, n + 1):
            if owner[x] == c and inside[x]:
                total += end - since[x]
        answers.append(total)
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
