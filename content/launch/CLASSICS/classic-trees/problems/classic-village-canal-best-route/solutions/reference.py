import sys


def best_route(val, left, right):
    # Lists use places 1..n. Return the largest total of a route.
    n = len(val) - 1
    down = [0] * (n + 1)
    best = val[1]
    for v in range(n, 0, -1):
        a = max(down[left[v]], 0)
        b = max(down[right[v]], 0)
        down[v] = val[v] + max(a, b)  # viz: house
        best = max(best, val[v] + a + b)
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    val = [0] + data[1::3]
    left = [0] + data[2::3]
    right = [0] + data[3::3]
    print(best_route(val, left, right))


main()
