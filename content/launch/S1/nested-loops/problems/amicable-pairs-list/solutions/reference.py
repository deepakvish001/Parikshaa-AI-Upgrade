import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                         # viz: read
    found = 0
    for a in range(2, n + 1):
        sa = 1                               # 1 divides every a >= 2
        d = 2
        while d * d <= a:
            if a % d == 0:
                sa += d
                if d != a // d:
                    sa += a // d
            d += 1
        b = sa
        if a < b <= n:
            sb = 1                           # viz: candidate
            d = 2
            while d * d <= b:
                if b % d == 0:
                    sb += d
                    if d != b // d:
                        sb += b // d
                d += 1
            if sb == a:
                print(a, b)                  # viz: pair
                found += 1
    if found == 0:
        print("NONE")


main()
