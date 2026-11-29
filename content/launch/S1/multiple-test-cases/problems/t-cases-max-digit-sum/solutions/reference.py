import sys


def main():
    data = sys.stdin.read().split()
    t = int(data[0])                         # viz: read-t
    ptr = 1
    for tc in range(1, t + 1):
        n = int(data[ptr])                   # viz: read-n
        ptr += 1
        best = 0                             # viz: reset
        for i in range(n):
            x = int(data[ptr])
            ptr += 1
            s = 0
            v = x
            while v > 0:
                s += v % 10
                v //= 10
            if s > best:                     # viz: digits
                best = s                     # viz: better
        print(best)                          # viz: print


main()
