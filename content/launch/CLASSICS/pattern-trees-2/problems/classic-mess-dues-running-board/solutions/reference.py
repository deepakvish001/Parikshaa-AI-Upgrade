import sys


def greater_sum(n, key, left, right):
    # left[i] and right[i] are the children of record i, 0 for none. Return the new values of records 1..n.
    value = [0] * (n + 1)
    stack = []
    total = 0
    node = 1
    while stack or node:
        while node:
            stack.append(node)  # viz: wait
            node = right[node]
        node = stack.pop()
        total += key[node]
        value[node] = total  # viz: give
        node = left[node]
    return value[1:]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    key = [0] + data[1:1 + n]
    left = [0] + data[1 + n::2]
    right = [0] + data[2 + n::2]
    print(*greater_sum(n, key, left, right))


main()
