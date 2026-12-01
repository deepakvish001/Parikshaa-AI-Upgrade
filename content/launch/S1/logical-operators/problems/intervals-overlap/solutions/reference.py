import sys


def main():
    data = sys.stdin.read().split()
    a, b = int(data[0]), int(data[1])
    c, d = int(data[2]), int(data[3])     # viz: read
    left_ok = a <= d                      # viz: left
    right_ok = c <= b                     # viz: right
    if left_ok and right_ok:
        ans = "YES"                       # viz: decide
    else:
        ans = "NO"
    print(ans)                            # viz: print


main()
