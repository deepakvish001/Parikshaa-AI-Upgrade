import sys


def fits(p, seen, n, z):
    return abs(seen - p) <= z * (p * (1 - p) / n) ** 0.5


def edge(inside, outside, seen, n, z):
    if fits(outside, seen, n, z):
        return outside
    for _ in range(80):
        mid = (inside + outside) / 2
        if fits(mid, seen, n, z):
            inside = mid
        else:
            outside = mid
    return inside


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        r, z = int(data[at]), float(data[at + 1])
        at += 2
        ks = [int(x) for x in data[at:at + r]]
        at += r
        ns = [int(x) for x in data[at:at + r]]
        at += r
        for k, n in zip(ks, ns):
            if n == 0:
                print("0.000000000 1.000000000 0.000000000 1.000000000")
                continue
            seen = k / n
            half = z * (seen * (1 - seen) / n) ** 0.5
            row = (max(0.0, seen - half), min(1.0, seen + half), edge(seen, 0.0, seen, n, z), edge(seen, 1.0, seen, n, z))
            print("%.9f %.9f %.9f %.9f" % row)


main()
