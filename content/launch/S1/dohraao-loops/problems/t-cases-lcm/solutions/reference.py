import sys


def main():
    data = sys.stdin.read().split()
    t = int(data[0])                         # viz: read-t
    pos = 1
    for tc in range(1, t + 1):
        a = int(data[pos])
        b = int(data[pos + 1])               # viz: read-ab
        pos += 2
        x = a
        y = b
        while y != 0:
            r = x % y
            x = y
            y = r
        g = x                                # viz: gcd
        print(a // g * b)                    # viz: print


main()
