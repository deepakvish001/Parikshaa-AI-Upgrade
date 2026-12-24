import sys


def best_run(n, val, left, right, d):
    # Return (count, first_milestone).
    a, stack, node = [], [], 1
    while stack or node:
        while node:
            stack.append(node)
            node = left[node]
        node = stack.pop()
        a.append(val[node])
        node = right[node]
    best, first, start = 0, 0, 0
    for end in range(n):
        while a[end] - a[start] >= d and start < end:
            start += 1
        if end - start + 1 > best:  # viz: slide
            best, first = end - start + 1, a[start]
    return best, first


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    val, left, right = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    for i in range(1, n + 1):
        val[i], left[i], right[i] = map(int, data[3 * i - 2:3 * i + 1])
    print(*best_run(n, val, left, right, int(data[-1])))


main()
