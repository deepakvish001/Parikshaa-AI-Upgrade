import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # l = the first step down from the left: the first index with a[l] > a[l + 1].
    l = 0
    while l + 1 < n and a[l] <= a[l + 1]:
        l += 1  # viz: scan-left
    if l == n - 1:
        sys.stdout.write("0 0\n")  # already non-decreasing
        return
    # r = the last step down from the right: the last index with a[r - 1] > a[r].
    r = n - 1
    while a[r - 1] <= a[r]:
        r -= 1  # viz: scan-right
    # Every student from l to r must move. Their smallest and largest values decide how far
    # the window must grow: a student outside that is larger than lo (on the left) or smaller
    # than hi (on the right) is also out of place.
    lo = min(a[l:r + 1])
    hi = max(a[l:r + 1])  # viz: range
    while l > 0 and a[l - 1] > lo:
        l -= 1  # viz: left
    while r < n - 1 and a[r + 1] < hi:
        r += 1  # viz: right
    sys.stdout.write(f"{l + 1} {r + 1}\n")


main()
