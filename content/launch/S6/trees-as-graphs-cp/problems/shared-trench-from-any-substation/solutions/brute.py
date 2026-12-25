import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    near = [[] for _ in range(n + 1)]
    end = 2 + 3 * (n - 1)
    for i in range(2, end, 3):
        x, y, c = data[i:i + 3]
        near[x].append((y, c))
        near[y].append((x, c))
    for i in range(end, end + 3 * q, 3):
        s, a, b = data[i:i + 3]
        before = {s: (0, 0)}
        stack = [s]
        while stack:
            x = stack.pop()
            for y, c in near[x]:
                if y != before[x][0]:
                    before[y] = (x, c)
                    stack.append(y)
        first = set()
        while a != s:
            first.add(a)
            a = before[a][0]
        total = 0
        while b != s:
            if b in first:
                total += before[b][1]
            b = before[b][0]
        print(total)


main()
