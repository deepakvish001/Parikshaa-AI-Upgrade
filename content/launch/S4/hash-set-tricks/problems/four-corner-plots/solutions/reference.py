import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    pts = [(int(data[1 + 2 * p]), int(data[2 + 2 * p])) for p in range(n)]
    B = 10**9 + 1                          # every y is below B, so x * B + y is a unique key
    have = set(x * B + y for x, y in pts)  # all pegs, 1 number per peg
    pts.sort()                             # by x, then by y
    ans = 0
    for p in range(n):
        x1, y1 = pts[p]   # viz: corner
        k1 = x1 * B
        for x2, y2 in pts[p + 1:]:
            # (x1, y1) is the lower-left corner and (x2, y2) the upper-right one;
            # the plot exists when the other 2 corners are pegs too
            if x2 > x1 and y2 > y1 and k1 + y2 in have and x2 * B + y1 in have:
                ans += 1   # viz: plot
    print(ans)


main()
