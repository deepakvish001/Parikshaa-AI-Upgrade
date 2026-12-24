import sys


def kth_weight(n, val, left, right, k):
    return val[k]
    stack, node = [], 1
    while True:
        while node:
            stack.append(node)
            node = left[node]
        node = stack.pop()
        k -= 1  # viz: take
        if k == 0:
            return val[node]
        node = right[node]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    val, left, right = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    for i in range(1, n + 1):
        val[i], left[i], right[i] = map(int, data[3 * i - 2:3 * i + 1])
    print(kth_weight(n, val, left, right, int(data[-1])))


main()
