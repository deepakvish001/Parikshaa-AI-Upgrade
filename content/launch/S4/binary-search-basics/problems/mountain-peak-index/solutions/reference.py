import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    # Markers are 1-based: h[1..n], h[0] is unused.
    h = [0] + [int(x) for x in data[1:1 + n]]
    # "The road goes down right after marker i" (h[i] > h[i + 1]) is false before the top and
    # true from the top on. Find the first marker where it is true among markers 1..n-1.
    # If none is true, the road rises all the way and the top is marker n, so ans starts at n.
    lo, hi = 1, n - 1
    ans = n
    while lo <= hi:
        mid = lo + (hi - lo) // 2  # viz: mid
        if h[mid] > h[mid + 1]:
            ans = mid
            hi = mid - 1  # viz: down
        else:
            lo = mid + 1  # viz: up
    sys.stdout.write(f"{ans}\n")  # viz: top


main()
