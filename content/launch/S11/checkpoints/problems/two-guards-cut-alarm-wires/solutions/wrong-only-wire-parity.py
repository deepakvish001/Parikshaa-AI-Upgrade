import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    near = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        a, b = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        near[a].append(b)
        near[b].append(a)
    parent = [0] * (n + 1)
    order = [1]
    for box in order:
        for other in near[box]:
            if other != parent[box]:
                parent[other] = box
                order.append(other)
    size = [1] * (n + 1)
    for box in reversed(order[1:]):
        size[parent[box]] += size[box]
    print(sum(1 for box in order[1:] if (n - 1 - size[box]) % 2 == 0))


main()
