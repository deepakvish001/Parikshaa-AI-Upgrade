import random
import sys

sys.setrecursionlimit(10000)

# A fixed seed keeps the dry run the same on every run. The tests are fixed in advance,
# so no test is built against this seed; on a judge with hacking, seed from the clock.
rng = random.Random(7)


def partition3(a, v):
    # Split a into the items < v, == v and > v (three new lists).
    less = [x for x in a if x < v]
    equal = [x for x in a if x == v]
    more = [x for x in a if x > v]
    return less, equal, more


def quick_sort3(a):
    # Return a sorted copy of a: random pivot, three-way split.
    # The equal block is final at once, so equal sheets never cost a second pass.
    if len(a) <= 1:
        return a  # viz: base
    v = a[rng.randrange(len(a))]
    less, equal, more = partition3(a, v)  # viz: split
    return quick_sort3(less) + equal + quick_sort3(more)


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(" ".join(map(str, quick_sort3(a))) + "\n")


main()
