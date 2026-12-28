import sys
import math


def log_part(u, la, lb, p):
    one, two = la + 2 * u, lb - 2 * p * u
    top = max(one, two)
    return top + math.log(math.exp(one - top) + math.exp(two - top))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, h, k = (int(x) for x in data[at:at + 3])
        at += 3
        p = [int(x) for x in data[at:at + h]]
        at += h
        into, out = [0.0] * h, [0.0] * h
        for j in range(h):
            for _ in range(d):
                into[j] += float(data[at]) ** 2
                at += 1
        for j in range(h):
            into[j] += float(data[at]) ** 2
            at += 1
        for _ in range(k):
            for j in range(h):
                out[j] += float(data[at]) ** 2
                at += 1
        parts = []
        for j in range(h):
            if into[j] == 0 or out[j] == 0:
                parts.append(0.0)
                continue
            la, lb = math.log(into[j]), math.log(out[j])
            lo, hi = -400.0, 400.0
            for _ in range(200):
                one, two = lo + (hi - lo) / 3, hi - (hi - lo) / 3
                if log_part(one, la, lb, p[j]) <= log_part(two, la, lb, p[j]):
                    hi = two
                else:
                    lo = one
            parts.append(math.exp(log_part((lo + hi) / 2, la, lb, p[j])))
        print("%.9e" % sum(parts))
        print(" ".join("%.9e" % x for x in parts))


main()
