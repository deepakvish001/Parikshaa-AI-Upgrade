import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        a, b = data[2 + 2 * i], data[3 + 2 * i]
        near[a].append(b)
        near[b].append(a)
    answer = []
    for closed in range(1, n + 1):
        if n == 1:
            break
        start = 1 if closed != 1 else 2
        seen = {start, closed}
        todo = [start]
        while todo:
            u = todo.pop()
            for v in near[u]:
                if v not in seen:
                    seen.add(v)
                    todo.append(v)
        if len(seen) < n:
            answer.append(closed)
    print(len(answer), *answer)


main()
