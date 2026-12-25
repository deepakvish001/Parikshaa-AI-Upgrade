import sys


def longest_route(n, d, height, left, right):
    # Tanks are 1..n, root 1, a missing child is 0. Return the number of tanks.
    up = [1] * (n + 1)
    down = [1] * (n + 1)
    best = 1
    for u in range(n, 0, -1):
        for side, child in ((0, left[u]), (1, right[u])):
            if child:
                step = height[child] - height[u]
                if 1 <= step <= d:
                    up[u] = max(up[u], up[child] + 1)
                    if side == 1:
                        best = max(best, up[u])
                        up[u] = 1
                elif 1 <= -step <= d:
                    down[u] = max(down[u], down[child] + 1)
                    if side == 0:
                        best = max(best, down[u])
                        down[u] = 1
        best = max(best, up[u] + down[u] - 1)  # viz: join
    return best


def main():
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    height = [0] + [int(x) for x in data[2::3]]
    left = [0] + [int(x) for x in data[3::3]]
    right = [0] + [int(x) for x in data[4::3]]
    print(longest_route(n, d, height, left, right))


main()
