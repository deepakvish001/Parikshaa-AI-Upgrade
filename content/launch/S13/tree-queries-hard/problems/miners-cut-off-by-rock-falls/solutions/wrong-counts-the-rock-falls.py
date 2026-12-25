import sys


def solve(n, p, ops):
    near = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        near[v].append((p[v], v))
        near[p[v]].append((v, v))
    shut = [0] * (n + 1)
    answers = []
    for op in ops:
        if op[0] == 3:
            seen = {op[1]}
            todo = [op[1]]
            while todo:
                x = todo.pop()
                for y, tunnel in near[x]:
                    if not shut[tunnel] and y not in seen:
                        seen.add(y)
                        todo.append(y)
            answers.append(len(seen))
        else:
            u, v = op[1], op[2]
            while u != v:
                if u < v:
                    u, v = v, u
                shut[u] = shut[u] + 1 if op[0] == 1 else max(0, shut[u] - 1)
                u = p[u]
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    p = [0, 0] + data[2:n + 1]
    at = n + 1
    ops = []
    for _ in range(q):
        size = 2 if data[at] == 3 else 3
        ops.append(data[at:at + size])
        at += size
    print("\n".join(map(str, solve(n, p, ops))))


main()
