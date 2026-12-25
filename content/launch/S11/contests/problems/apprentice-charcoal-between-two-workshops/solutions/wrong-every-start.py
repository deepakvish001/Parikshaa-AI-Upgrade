import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, h = data[0], data[1]
    near = [[] for _ in range(n + 1)]
    for i in range(2, len(data), 3):
        a, b, c = data[i:i + 3]
        near[a].append((b, c))
        near[b].append((a, c))
    total = 0
    for start in range(1, n + 1):
        todo = [(start, 0, h)]
        while todo:
            v, parent, coal = todo.pop()
            for u, c in near[v]:
                if u != parent and coal + c >= 0:
                    total += 1
                    todo.append((u, v, coal + c))
    print(total)


main()
