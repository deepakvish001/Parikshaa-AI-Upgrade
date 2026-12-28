import sys
import math


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        k, n = int(next(data)), int(next(data))
        low, high = float(next(data)), float(next(data))
        for _ in range(k):
            s = int(next(data))
            w = [float(next(data)) for _ in range(s)]
            total, used, out = 0.0, 0, 0
            for _ in range(n):
                step = [float(next(data)) for _ in range(s)]
                a = sum(v * v for v in step)
                b = sum(v * v for v in w)
                if a > 0 and b > 0:
                    q = 0.5 * (math.log10(a) - math.log10(b))
                    total += q
                    used += 1
                    if not low <= q <= high:
                        out += 1
                for j in range(s):
                    w[j] += step[j]
            print("%.8f %d" % (total / used if used else 0, out))


main()
