import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                # viz: read
    original = n                    # viz: copy
    rev = 0
    while n > 0:
        rev = rev * 10 + n % 10     # viz: build
        n = n // 10                 # viz: cut
    if rev == original:             # viz: compare
        print("YES")
    else:
        print("NO")


main()
