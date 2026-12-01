import sys
from math import gcd


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    pos = 1
    for _ in range(q):
        n, a, b = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        lc = a // gcd(a, b) * b   # numbers divisible by both a and b are the multiples of lcm(a, b)
        lo, hi = 1, n * min(a, b)   # the n-th multiple of the smaller one is lucky, so hi is enough
        ans = hi
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            c = mid // a + mid // b - mid // lc   # lucky tickets from 1 to mid
            if c >= n:
                ans = mid   # viz: yes
                hi = mid - 1
            else:
                lo = mid + 1   # viz: no
        out.append(ans)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
