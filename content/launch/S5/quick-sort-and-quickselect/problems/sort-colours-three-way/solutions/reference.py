import sys


def flag_sort(s):
    # One pass of the Dutch national flag partition on the list of letters s, in place.
    # Invariant while mid <= hi: s[0..lo-1] are R, s[lo..mid-1] are W, s[mid..hi] are not seen yet,
    # s[hi+1..n-1] are B. A swap of a position with itself is skipped and not counted.
    lo, mid, hi = 0, 0, len(s) - 1
    swaps = 0
    while mid <= hi:
        if s[mid] == "R":
            if lo != mid:
                s[lo], s[mid] = s[mid], s[lo]
                swaps += 1
            lo += 1
            mid += 1  # viz: red
        elif s[mid] == "W":
            mid += 1  # viz: white
        else:
            if mid != hi:
                s[mid], s[hi] = s[hi], s[mid]
                swaps += 1
            hi -= 1  # viz: blue
            # mid does not move: the letter that came from hi has not been seen yet.
    return swaps


def main():
    data = sys.stdin.read().split()
    s = list(data[1])
    swaps = flag_sort(s)
    sys.stdout.write("".join(s) + "\n" + str(swaps) + "\n")


main()
