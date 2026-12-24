import sys


def main():
    data = iter(sys.stdin.read().split())
    n, m, d = int(next(data)), int(next(data)), int(next(data))
    near = [[] for _ in range(n + 1)]
    for _ in range(m):
        a, b = int(next(data)), int(next(data))
        near[a].append(b)
        near[b].append(a)
    falls = [int(next(data)) for _ in range(d)]
    answer = [-1] * (n + 1)
    down = set()
    for k in range(d + 1):
        if k > 0:
            down.add(falls[k - 1])
        seen = {1}
        todo = [1]
        while todo:
            u = todo.pop()
            for v in near[u]:
                if v not in seen and v not in down:
                    seen.add(v)
                    todo.append(v)
        for t in range(1, n + 1):
            if t not in seen and answer[t] == -1:
                answer[t] = k
    print(*answer[1:])


main()
