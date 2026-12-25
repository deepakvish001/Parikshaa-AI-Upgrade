import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    val, left, right = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    for i in range(1, n + 1):
        val[i], left[i], right[i] = map(int, data[3 * i - 2:3 * i + 1])
    best, top = 0, 0
    for root in range(1, n + 1):
        order, stack, node = [], [], root
        while stack or node:
            while node:
                stack.append(node)
                node = left[node]
            node = stack.pop()
            order.append(val[node])
            node = right[node]
        if order == list(range(order[0], order[0] + len(order))) and len(order) > best:
            best, top = len(order), root
    print(best, top)


main()
