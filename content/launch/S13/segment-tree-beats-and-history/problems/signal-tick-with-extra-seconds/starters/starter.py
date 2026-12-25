import sys
from math import gcd


def common_ticks(n, cycle, orders):
    # orders: tuples (1, l, r, x), (2, p, c) or (3, l, r, d). Return the list of answers.
    # TODO: your code here
    return []


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, k, q = data[:3]
    cycle = [data[3 + i % k] for i in range(n)]
    at = 3 + k
    orders = []
    for _ in range(q):
        size = 3 if data[at] == 2 else 4
        orders.append(tuple(data[at:at + size]))
        at += size
    print("\n".join(map(str, common_ticks(n, cycle, orders))))


main()
