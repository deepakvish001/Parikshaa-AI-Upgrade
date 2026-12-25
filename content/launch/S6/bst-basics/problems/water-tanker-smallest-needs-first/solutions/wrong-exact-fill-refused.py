import sys


def homes_served(n, val, left, right, w):
    # Return (served, left_over).
    stack, node, served = [], 1, 0
    while stack or node:
        while node:
            stack.append(node)
            node = left[node]
        node = stack.pop()
        if val[node] >= w:  # viz: home
            break
        w -= val[node]
        served += 1
        node = right[node]
    return served, w


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    val, left, right = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    for i in range(1, n + 1):
        val[i], left[i], right[i] = map(int, data[3 * i - 2:3 * i + 1])
    print(*homes_served(n, val, left, right, int(data[-1])))


main()
