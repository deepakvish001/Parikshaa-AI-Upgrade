import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    # Places are 1-based: a[1..n], a[0] is unused.
    a = [0] + [int(x) for x in data[1:1 + n]]
    # Before the gap every place holds its own number, a[i] = i. From the gap on, every number
    # is shifted by 1, a[i] = i + 1. Find the first place with a[i] != i in [lo, hi].
    # If no place is shifted, the missing number is n + 1, so ans starts there.
    lo, hi = 1, n
    ans = n + 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2  # viz: mid
        if a[mid] != mid:
            ans = mid
            hi = mid - 1  # viz: shifted
        else:
            lo = mid + 1  # viz: inplace
    # The first shifted place is ans, so the number ans is the one that is not in the list.
    sys.stdout.write(f"{ans}\n")  # viz: found


main()
