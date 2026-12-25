import math
import sys

d = [int(x) for x in sys.stdin.read().split()]
i = 1
for _ in range(d[0]):
    s, p = d[i], d[i + 1]
    x = d[i + 2:i + 2 + s]
    i += 2 + s
    mean = sum(x) / s
    sd = math.sqrt(sum((v - mean) * (v - mean) for v in x) / (s - 1))
    y = sorted(x)
    low, rest = divmod((s - 1) * p, 100)
    cut = y[low]
    if rest:
        cut = y[low] + (y[low + 1] - y[low]) * rest / 100
    above = 0
    for v in x:
        if v > cut:
            above += 1
    print("%.4f %.4f %.4f %d" % (mean, sd, cut, above))
