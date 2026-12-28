import sys
from itertools import product


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        values = [float(x) for x in data[at:at + m]]
        at += m
        if len(set(values)) == 1:
            print("%.9f 0.000000000 0.000000000 0.000000000" % (n - 1))
            continue
        base = values[0]
        values = [x - base for x in values]
        centre = sum(values) / m
        true = sum((x - centre) ** 2 for x in values) / m
        seen = []
        for draw in product(values, repeat=n):
            mean = sum(draw) / n
            seen.append(sum((x - mean) ** 2 for x in draw))
        lo, hi = 0.0, 4.0
        for _ in range(70):
            u = (lo + hi) / 2
            if sum(s * (s * u - true) for s in seen) < 0:
                lo = u
            else:
                hi = u
        u = (lo + hi) / 2
        got = [s * u for s in seen]
        mean = sum(got) / len(got)
        var = sum((g - mean) ** 2 for g in got) / len(got)
        error = sum((g - true) ** 2 for g in got) / len(got)
        print("%.9f %.9f %.9f %.9f" % (1 / u, mean - true, var, error))


main()
