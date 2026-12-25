import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    r = data[1 : n + 1]
    near = [[] for _ in range(n)]
    for i in range(n + 1, len(data), 2):
        a, b = data[i] - 1, data[i + 1] - 1
        near[a].append(b)
        near[b].append(a)
    out = []
    for s in range(n):
        count = 0
        todo = [(s, -1, 0)]
        while todo:
            x, up, d = todo.pop()
            if x != s and d <= r[s] and d <= r[x]:
                count += 1
            for y in near[x]:
                if y != up:
                    todo.append((y, x, d + 1))
        out.append(count)
    print(*out)


main()
