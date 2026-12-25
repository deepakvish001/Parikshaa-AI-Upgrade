import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K = data[:2]
    road = [[] for _ in range(n)]
    for i in range(n - 1):
        u, v, w = data[2 + 3 * i: 5 + 3 * i]
        road[u - 1].append((v - 1, w))
        road[v - 1].append((u - 1, w))
    total = 0
    for start in range(n):
        stack = [(start, -1, K)]
        while stack:
            x, parent, money = stack.pop()
            for y, w in road[x]:
                if y != parent and money + w >= 0:
                    total += 1
                    stack.append((y, x, money + w))
    print(total)


main()
