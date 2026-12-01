import sys

sys.setrecursionlimit(10000)


def count_pairs(s, tmp, lo, hi):
    # Sorts s[lo:hi] ascending and returns the number of pairs i < j in [lo, hi) with s[i] < s[j].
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
            # s[j] <= s[i]: the left scores already placed, s[lo..i-1], are all below s[j].
            total += i - lo  # viz: count
            tmp[k] = s[j]
            j += 1
        k += 1
    while i < mid:
        tmp[k] = s[i]
        i += 1
        k += 1
    while j < hi:
        # Every left score was placed, so every one of them is below s[j].
        total += mid - lo  # viz: rest
        tmp[k] = s[j]
        j += 1
        k += 1
    s[lo:hi] = tmp[lo:hi]
    return total


def higher_pairs(marks):
    # marks: list of (maths, science). Sort by maths; equal maths go science HIGH to LOW,
    # so two students with the same maths mark are never counted as an increasing pair.
    order = sorted(marks, key=lambda p: (p[0], -p[1]))
    s = [p[1] for p in order]
    return count_pairs(s, [0] * len(s), 0, len(s))


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    marks = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
    sys.stdout.write(str(higher_pairs(marks)) + "\n")


main()
