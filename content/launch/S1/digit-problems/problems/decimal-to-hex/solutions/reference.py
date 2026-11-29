import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                    # viz: read
    p = 1
    while p * 16 <= n:                  # the biggest place value that is <= n
        p = p * 16                      # viz: grow
    while p > 0:
        d = n // p                      # viz: digit
        if d < 10:
            print(d, end="")
        else:
            print(chr(ord("A") + d - 10), end="")   # 10 to 15 become A to F
        n = n % p                       # viz: rest
        p = p // 16                     # viz: move
    print()


main()
