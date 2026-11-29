import math
import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                         # viz: read
    count = 0
    for a in range(1, n + 1):
        for b in range(a + 1, n + 1):
            s = a * a + b * b
            if s > n * n:
                break                        # viz: stop
            c = int(math.sqrt(s))
            while c * c > s:
                c -= 1
            while (c + 1) * (c + 1) <= s:
                c += 1
            if c * c == s:
                count += 1                   # viz: found
    print(count)                             # viz: print


main()
