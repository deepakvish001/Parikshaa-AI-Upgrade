import sys


def big_steps(D, p):
    a = sorted(p)
    n = len(a)
    most = 0
    left = 0
    for right in range(n):
        while a[right] - a[left] >= D:
            left += 1
        most = max(most, right - left + 1)  # viz: window
    order = []
    for r in range(most):
        order.extend(a[r::most])  # viz: chain
    return n - most, order


def main():
    d = list(map(int, sys.stdin.read().split()))
    jumps, order = big_steps(d[1], d[2:])
    print(jumps)
    print(*order)


main()
