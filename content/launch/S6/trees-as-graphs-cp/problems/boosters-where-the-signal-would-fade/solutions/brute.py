import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, reach = data[0], data[1]
    near = [[] for _ in range(n + 1)]
    for i in range(2, len(data), 3):
        a, b, c = data[i:i + 3]
        near[a].append((b, c))
        near[b].append((a, c))
    before = {1: (0, 0)}
    stack = [1]
    while stack:
        x = stack.pop()
        for y, c in near[x]:
            if y != before[x][0]:
                before[y] = (x, c)
                stack.append(y)
    longest = [0] * (n + 1)
    for x in range(2, n + 1):
        p, c = before[x]
        longest[p] = max(longest[p], c)
    total = 0
    for x in range(1, n + 1):
        route = [x]
        while route[-1] != 1:
            route.append(before[route[-1]][0])
        route.reverse()
        travelled = 0
        put = False
        for i, y in enumerate(route):
            if i > 0:
                travelled += before[y][1]
            put = travelled + longest[y] > reach
            if put:
                travelled = 0
        total += put
    print(total)


main()
