import sys


def smallest_tilt(s):
    def fits(limit):
        low = high = 0
        for c in s:
            low += 1 if c == "L" else -1
            high += -1 if c == "R" else 1
            if low < -limit:
                low += 2
            if high > limit:
                high -= 2
            if low > high:  # viz: step
                return False
        return True

    lo, hi = 1, len(s)
    while lo < hi:
        mid = (lo + hi) // 2
        if fits(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo


def main():
    print(smallest_tilt(sys.stdin.read().strip()))


main()
