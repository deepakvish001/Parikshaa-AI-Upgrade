import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    below = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        below[data[i]].append(i)
    opened = [False] * (n + 1)
    at = n + 1
    for _ in range(q):
        t, v = data[at], data[at + 1]
        at += 2
        if t == 1:
            opened[v] = not opened[v]
            continue
        total = 0
        todo = [v]
        while todo:
            x = todo.pop()
            total += 1
            for y in below[x]:
                if not opened[y]:
                    todo.append(y)
        print(total)


main()
