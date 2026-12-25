import sys


def wrong_boards(n, val, left, right):
    total = 0
    todo = [(1, 0, 10**9 + 1)]
    while todo:
        node, low, high = todo.pop()
        if not low < val[node] < high:  # viz: check
            total += 1
        if left[node]:
            todo.append((left[node], low, min(high, val[node])))
        if right[node]:
            todo.append((right[node], max(low, val[node]), high))
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    val, left, right = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    for i in range(1, n + 1):
        val[i], left[i], right[i] = map(int, data[3 * i - 2:3 * i + 1])
    print(wrong_boards(n, val, left, right))


main()
