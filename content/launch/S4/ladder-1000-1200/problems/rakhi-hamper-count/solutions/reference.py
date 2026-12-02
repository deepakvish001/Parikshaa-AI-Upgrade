import sys
from itertools import repeat
from operator import mul, sub


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    b = [int(x) for x in data[2 + n:2 + 2 * n]]

    def extra(x):
        # Units to buy for x hampers: item i is short by a[i] * x - b[i] when that is positive.
        return sum(v for v in map(sub, map(mul, a, repeat(x, n)), b) if v > 0)

    # lo: hampers the stock alone allows (no buying), so lo always works.
    # hi: even with all k units spent on item i, x * a[i] <= b[i] + k, for every i.
    lo = min(b[i] // a[i] for i in range(n))
    hi = min((b[i] + k) // a[i] for i in range(n))
    ans = lo
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if extra(mid) <= k:
            ans = mid
            lo = mid + 1  # viz: yes
        else:
            hi = mid - 1  # viz: no
    sys.stdout.write(f"{ans}\n")  # viz: done


main()
