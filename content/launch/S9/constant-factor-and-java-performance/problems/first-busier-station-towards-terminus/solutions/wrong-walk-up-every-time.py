import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    crowd = [0] + data[1:n + 1]
    ends = data[n + 1:]
    near = [[] for _ in range(n + 1)]
    for i in range(0, len(ends), 2):
        near[ends[i]].append(ends[i + 1])
        near[ends[i + 1]].append(ends[i])
    up = [0] * (n + 1)
    todo = [1]
    while todo:
        u = todo.pop()
        for v in near[u]:
            if v != up[u]:
                up[v] = u
                todo.append(v)
    answer = []
    for v in range(1, n + 1):
        at = up[v]
        while at and crowd[at] <= crowd[v]:
            at = up[at]
        answer.append(at)
    print(*answer)


main()
