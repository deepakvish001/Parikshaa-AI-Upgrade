import sys

sys.setrecursionlimit(10000)


def count_inversions(a, tmp, lo, hi):
    # Sorts a[lo..hi] (both ends included) and returns the pairs i < j inside it with a[i] > a[j].
    # Base case: one student has no pair.
    if lo >= hi:
        return 0
    mid = (lo + hi) // 2
    # Leap of faith: pairs inside each half are counted, and each half comes back sorted.
    inv = count_inversions(a, tmp, lo, mid) + count_inversions(a, tmp, mid + 1, hi)
    i, j, k = lo, mid + 1, lo
    while i <= mid and j <= hi:
        if a[i] <= a[j]:
            # Equal heights never need a swap, so a tie goes left and adds nothing.
            tmp[k] = a[i]
            i += 1
        else:
            # a[j] must pass every left number still waiting: mid - i + 1 swaps.
            tmp[k] = a[j]
            inv += mid - i + 1  # viz: cross
            j += 1
        k += 1
    while i <= mid:
        tmp[k] = a[i]
        i += 1
        k += 1
    while j <= hi:
        tmp[k] = a[j]
        j += 1
        k += 1
    a[lo:hi + 1] = tmp[lo:hi + 1]
    return inv


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        heights = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        tmp = [0] * n
        # Shortest first: pairs with heights[i] > heights[j].
        up = count_inversions(heights[:], tmp, 0, n - 1)
        # Tallest first: pairs with heights[i] < heights[j], which are the inversions of the negated heights.
        neg = [-x for x in heights]
        down = count_inversions(neg, tmp, 0, n - 1)  # viz: answer
        out.append(str(up) + " " + str(down))
    sys.stdout.write("\n".join(out) + "\n")


main()
