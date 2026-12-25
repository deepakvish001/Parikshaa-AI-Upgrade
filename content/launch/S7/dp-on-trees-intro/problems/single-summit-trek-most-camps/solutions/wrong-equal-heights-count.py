import sys


def summit_trek(n, parent, height):
    # parent[i] for i = 2..n, height[i] for i = 1..n.
    fall = [0] * (n + 1)
    hill = [0] * (n + 1)
    best = 1
    for v in range(n, 1, -1):
        p = parent[v]
        down = fall[v] + 1 if height[v] <= height[p] else 0
        arm = hill[v] + 1 if height[v] > height[p] else down
        best = max(best, 1 + down + hill[p], 1 + arm + fall[p])  # viz: join
        fall[p] = max(fall[p], down)
        hill[p] = max(hill[p], arm)
    return max(best, 1 + max(hill))


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    height = [0] + data[1:1 + n]
    parent = [0, 0] + data[1 + n:]
    print(summit_trek(n, parent, height))


main()
