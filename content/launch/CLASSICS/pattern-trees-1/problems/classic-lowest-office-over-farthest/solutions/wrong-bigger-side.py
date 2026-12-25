import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    left = [0] + [int(x) for x in data[1:2 * n + 1:2]]
    right = [0] + [int(x) for x in data[2:2 * n + 2:2]]
    order = [1]
    depth = [0] * (n + 1)
    for u in order:
        for v in (left[u], right[u]):
            if v:
                depth[v] = depth[u] + 1
                order.append(v)
    size = [0] * (n + 1)
    for u in reversed(order):
        size[u] = 1 + size[left[u]] + size[right[u]]
    u = 1
    while size[left[u]] != size[right[u]]:
        u = left[u] if size[left[u]] > size[right[u]] else right[u]
    print(u, max(depth))


main()
