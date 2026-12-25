import sys


def winning_cuts(n, u, v):
    near = [[] for _ in range(n + 1)]
    for a, b in zip(u, v):
        near[a].append(b)
        near[b].append(a)
    parent = [0] * (n + 1)
    order = [1]
    for box in order:
        for other in near[box]:
            if other != parent[box]:
                parent[other] = box
                order.append(other)
    value = [0] * (n + 1)
    for box in reversed(order[1:]):
        value[parent[box]] ^= value[box] + 1  # viz: up
    need = [-1] * (n + 1)
    need[1] = 0
    total = 0
    for box in order[1:]:
        top = parent[box]
        if value[1] == 0:
            continue
        rest = value[top] ^ (value[box] + 1)
        if value[box] + 1 == value[1]:
            total += 1  # viz: cut
        need[box] = (need[top] ^ rest) - 1
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    u = [int(x) for x in data[1::2]]
    v = [int(x) for x in data[2::2]]
    print(winning_cuts(n, u, v))


main()
