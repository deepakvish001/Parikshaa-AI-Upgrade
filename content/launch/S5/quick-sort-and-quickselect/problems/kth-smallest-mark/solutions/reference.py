import random
import sys

rng = random.Random(2026)  # a fixed seed, so every run is the same


def kth_smallest(a, k):
    # Quickselect: the k-th smallest (k is 1-based) of the list a. Each round picks a random pivot
    # value v and splits a into the marks < v, == v and > v. Only the part that holds the k-th smallest
    # is kept, so the list shrinks fast. The == v part makes many equal marks safe.
    while True:
        v = a[rng.randrange(len(a))]
        less = [x for x in a if x < v]
        same = a.count(v)
        if k <= len(less):
            a = less  # viz: left
        elif k <= len(less) + same:
            return v  # viz: found
        else:
            k -= len(less) + same
            a = [x for x in a if x > v]  # viz: right


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    marks = [int(t) for t in data[2:2 + n]]
    ks = [int(t) for t in data[2 + n:2 + n + q]]
    out = []
    for k in ks:
        out.append(str(kth_smallest(marks, k)))  # kth_smallest builds new lists, marks is not changed
    sys.stdout.write("\n".join(out) + "\n")


main()
