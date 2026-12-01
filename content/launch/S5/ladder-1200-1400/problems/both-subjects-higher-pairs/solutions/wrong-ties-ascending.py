import sys

# Wrong: sorts by (maths, science) both ascending. Two students with the SAME maths mark then
# come in increasing science order, and the merge counts them as a pair, though neither has
# a higher maths mark than the other.
sys.setrecursionlimit(10000)


def count_pairs(s, tmp, lo, hi):
    if hi - lo <= 1:
        return 0
    mid = (lo + hi) // 2
    total = count_pairs(s, tmp, lo, mid) + count_pairs(s, tmp, mid, hi)
    i, j, k = lo, mid, lo
    while i < mid and j < hi:
        if s[i] < s[j]:
            tmp[k] = s[i]
            i += 1
        else:
            total += i - lo
            tmp[k] = s[j]
            j += 1
        k += 1
    while i < mid:
        tmp[k] = s[i]
        i += 1
        k += 1
    while j < hi:
        total += mid - lo
        tmp[k] = s[j]
        j += 1
        k += 1
    s[lo:hi] = tmp[lo:hi]
    return total


data = sys.stdin.buffer.read().split()
n = int(data[0])
marks = sorted((int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n))
s = [p[1] for p in marks]
print(count_pairs(s, [0] * n, 0, n))
