import sys


def main():
    data = sys.stdin.read().split()
    a, b, c = int(data[0]), int(data[1]), int(data[2])   # viz: read
    ab, ac, bc = a + b, a + c, b + c                     # viz: sums
    ok = ab > c and ac > b and bc > a                    # viz: check
    if ok:
        ans = "YES"
    else:
        ans = "NO"
    print(ans)                                           # viz: print


main()
