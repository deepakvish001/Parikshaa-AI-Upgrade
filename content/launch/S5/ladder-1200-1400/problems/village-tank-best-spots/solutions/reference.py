import random
import sys

rng = random.Random(2024)


def kth_smallest(a, k):
    # Quickselect: the k-th smallest value of a (k from 0), expected O(len(a)).
    # Three-way split around a random pivot, then keep only the part that holds place k.
    while True:
        pivot = a[rng.randrange(len(a))]
        less = [v for v in a if v < pivot]
        equal = len(a) - len(less) - sum(1 for v in a if v > pivot)
        if k < len(less):
            a = less  # viz: split
        elif k < len(less) + equal:
            return pivot
        else:
            k -= len(less) + equal
            a = [v for v in a if v > pivot]  # viz: split


def best_on_line(a):
    # Best tank coordinate on one axis: any value between the two middle values is best.
    n = len(a)
    lo = kth_smallest(a, (n - 1) // 2)
    hi = kth_smallest(a, n // 2)
    cost = sum(abs(v - lo) for v in a)
    ways = hi - lo + 1  # viz: axis
    return cost, ways


def tank_plan(xs, ys):
    cx, wx = best_on_line(xs)
    cy, wy = best_on_line(ys)
    return cx + cy, wx * wy


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    xs = [int(v) for v in data[1:2 * n + 1:2]]
    ys = [int(v) for v in data[2:2 * n + 2:2]]
    total, ways = tank_plan(xs, ys)
    print(total, ways)


main()
