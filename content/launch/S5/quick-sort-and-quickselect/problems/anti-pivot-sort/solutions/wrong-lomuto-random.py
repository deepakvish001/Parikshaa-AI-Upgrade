import random
import sys

sys.setrecursionlimit(1000000)

# Wrong: a random pivot with a two-way Lomuto split (< pivot to the left, the rest to the right).
# Sorted and reversed bundles are fine now. But when all sheets are equal, every pivot is that
# value, nothing is smaller, the pivot lands at lo, and each call removes one item:
# about n * n / 2 = 5 * 10^9 steps for n = 100000. Far past the time limit.


def quick_sort(a, lo, hi):
    if lo >= hi:
        return
    r = random.randint(lo, hi)
    a[r], a[hi] = a[hi], a[r]
    pivot = a[hi]
    i = lo
    for j in range(lo, hi):
        if a[j] < pivot:
            a[i], a[j] = a[j], a[i]
            i += 1
    a[i], a[hi] = a[hi], a[i]
    quick_sort(a, lo, i - 1)
    quick_sort(a, i + 1, hi)


data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
quick_sort(a, 0, n - 1)
print(" ".join(map(str, a)))
