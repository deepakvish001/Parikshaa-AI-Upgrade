import sys


def find_token(n, val, left, right, x):
    # Return (found, looked): found is 1 or 0, looked is the number of tags read.
    node, looked = 1, 0
    while node:
        looked += 1  # viz: read
        if val[node] == x:
            return 1, looked
        node = left[node] if x < val[node] else right[node]
    return 0, looked + 1


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    val, left, right = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    for i in range(1, n + 1):
        val[i], left[i], right[i] = map(int, data[3 * i - 2:3 * i + 1])
    x = int(data[-1])
    print(*find_token(n, val, left, right, x))


main()
