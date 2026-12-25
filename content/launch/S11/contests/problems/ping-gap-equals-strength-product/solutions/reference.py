import sys
from operator import eq


def echo_pairs(n, a):
    # a[0..n-1] are the strengths. Return the number of pairs i < j with j - i = a[i] * a[j].
    total = 0
    for i, x in enumerate(a):
        limit = (n - 1) // x
        right = min(x, limit)
        if right:
            part = a[i + x:i + x * right + 1:x]
            total += sum(map(eq, part, range(1, len(part) + 1)))  # viz: look
        left = min(x - 1, limit)
        if left and i >= x:
            stop = i - x * left - 1
            part = a[i - x:stop if stop >= 0 else None:-x]
            total += sum(map(eq, part, range(1, len(part) + 1)))
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:]]
    print(echo_pairs(n, a))


main()
