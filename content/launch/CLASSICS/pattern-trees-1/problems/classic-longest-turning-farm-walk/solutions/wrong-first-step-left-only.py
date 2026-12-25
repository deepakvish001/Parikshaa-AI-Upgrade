import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    left = [0] + [int(x) for x in data[1:2 * n + 1:2]]
    right = [0] + [int(x) for x in data[2:2 * n + 2:2]]
    order = [1]
    for node in order:
        for child in (left[node], right[node]):
            if child:
                order.append(child)
    go_left = [0] * (n + 1)
    go_right = [0] * (n + 1)
    for node in reversed(order):
        if left[node]:
            go_left[node] = 1 + go_right[left[node]]
        if right[node]:
            go_right[node] = 1 + go_left[right[node]]
    print(max(go_left))


main()
