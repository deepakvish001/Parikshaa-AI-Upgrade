import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, days = data[0], data[1], data[2]
    lanes = [data[3 + 4 * i:7 + 4 * i] for i in range(m)]
    count = [0] * (n + 1)
    for day in range(1, days + 1):
        near = [[] for _ in range(n + 1)]
        for u, v, l, r in lanes:
            if l <= day <= r:
                near[u].append(v)
                near[v].append(u)
        seen = [False] * (n + 1)
        seen[1] = True
        stack = [1]
        while stack:
            x = stack.pop()
            count[x] += 1
            for y in near[x]:
                if not seen[y]:
                    seen[y] = True
                    stack.append(y)
    print(*count[1:])


main()
