import sys

sys.setrecursionlimit(10000)


def count_inversions(a, tmp, lo, hi):
    if lo >= hi:
        return 0
    mid = (lo + hi) // 2
    inv = count_inversions(a, tmp, lo, mid) + count_inversions(a, tmp, mid + 1, hi)
    i, j, k = lo, mid + 1, lo
    while i <= mid and j <= hi:
        if a[i] <= a[j]:
            tmp[k] = a[i]
            i += 1
        else:
            tmp[k] = a[j]
            inv += mid - i + 1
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
        up = count_inversions(heights[:], [0] * n, 0, n - 1)
        # Bug: "every pair is out of order for one of the two drills", so it uses the same formula for both
        # and takes the rest of the pairs. Pairs of equal heights are out of order for neither drill.
        down = n * (n - 1) // 2 - up
        out.append(str(up) + " " + str(down))
    sys.stdout.write("\n".join(out) + "\n")


main()
