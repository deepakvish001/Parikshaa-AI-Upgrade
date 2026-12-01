import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    # Seats are 1-based: a[1..n], a[0] is unused.
    a = [0] + [int(x) for x in data[1:1 + n]]
    # The cards rise by at least 1 per seat, so a[i] - i never goes down.
    # Find the first seat with a[i] - i >= 0 in the closed range [lo, hi];
    # ans = -1 until such a seat is seen.
    lo, hi = 1, n
    ans = -1
    while lo <= hi:
        mid = lo + (hi - lo) // 2  # viz: mid
        if a[mid] - mid >= 0:
            ans = mid
            hi = mid - 1  # viz: left
        else:
            lo = mid + 1  # viz: right
    # Seat ans is the first with a[ans] >= ans. It is a match only if the card is exactly ans.
    ans = ans if ans != -1 and a[ans] == ans else -1  # viz: check
    sys.stdout.write(f"{ans}\n")


main()
