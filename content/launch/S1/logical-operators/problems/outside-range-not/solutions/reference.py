import sys


def main():
    data = sys.stdin.read().split()
    x, lo, hi = int(data[0]), int(data[1]), int(data[2])   # viz: read
    inside = lo <= x and x <= hi                           # viz: inside
    outside = not inside                                   # viz: flip
    if outside:
        ans = "YES"
    else:
        ans = "NO"
    print(ans)                                             # viz: print


main()
