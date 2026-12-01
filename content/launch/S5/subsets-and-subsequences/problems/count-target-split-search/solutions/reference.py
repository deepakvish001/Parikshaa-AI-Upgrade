import sys
from collections import Counter

sys.setrecursionlimit(10000)


def collect_sums(a, i, end, s, out):
    # Pick or skip each of a[i..end-1]; s is the sum of the items picked so far.
    # Base case: every item of this half is decided, so s is the sum of one subset.
    if i == end:
        out.append(s)  # viz: leaf
        return
    collect_sums(a, i + 1, end, s + a[i], out)  # pick a[i]
    collect_sums(a, i + 1, end, s, out)  # skip a[i]


def count_target(a, k):
    n = len(a)
    mid = n // 2
    # All 2^mid sums of the left half and all 2^(n - mid) sums of the right half.
    # The empty subset of each half is a leaf too (its sum is 0).
    left = []
    collect_sums(a, 0, mid, 0, left)
    right = []
    collect_sums(a, mid, n, 0, right)
    # How many times each sum appears on the right (a hash map; C++ and Java sort and use two binary searches).
    seen = Counter(right)
    total = 0
    for s in left:
        # A full subset = a left part + a right part. The right part must add need.
        need = k - s
        found = seen.get(need, 0)
        total += found  # viz: match
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    sys.stdout.write(str(count_target(a, k)) + "\n")


main()
