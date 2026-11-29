import sys


def main():
    data = sys.stdin.read().split()
    a, b = int(data[0]), int(data[1])          # viz: read
    nonzero = b != 0                           # viz: guard
    ok = nonzero and a % b == 0                # viz: check
    if ok:
        ans = "YES"
    else:
        ans = "NO"
    print(ans)                                 # viz: print


main()
