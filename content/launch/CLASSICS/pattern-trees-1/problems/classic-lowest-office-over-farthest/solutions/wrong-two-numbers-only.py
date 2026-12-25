import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    left = [0] + [int(x) for x in data[1:2 * n + 1:2]]
    right = [0] + [int(x) for x in data[2:2 * n + 2:2]]
    up = [0] * (n + 1)
    depth = [0] * (n + 1)
    order = [1]
    for u in order:
        for v in (left[u], right[u]):
            if v:
                up[v] = u
                depth[v] = depth[u] + 1
                order.append(v)
    far = max(depth)
    deepest = [u for u in range(1, n + 1) if depth[u] == far]
    a, b = deepest[0], deepest[-1]
    while a != b:
        a, b = up[a], up[b]
    print(a, far)


main()
