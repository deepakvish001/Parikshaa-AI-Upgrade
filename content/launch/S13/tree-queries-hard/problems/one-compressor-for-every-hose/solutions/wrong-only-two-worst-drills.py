import sys


def solve(n, p, a, b):
    near = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        near[v].append(p[v])
        near[p[v]].append(v)
    worst = {a.index(max(a[1:]), 1), b.index(max(b[1:]), 1)}
    answers = []
    for v in range(1, n + 1):
        far = {v: 0}
        todo = [v]
        for x in todo:
            for y in near[x]:
                if y not in far:
                    far[y] = far[x] + 1
                    todo.append(y)
        answers.append(max(a[i] + b[i] * d for i, d in far.items() if i in worst))
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    p = [0, 0] + data[1:n]
    a = [0] + data[n:2 * n]
    b = [0] + data[2 * n:3 * n]
    print(*solve(n, p, a, b))


main()
