import sys


def keep_spins(coef, a, b, lid, u, v):
    kept = []
    for i in range(len(u)):
        x = a * (1 - u[i]) + b * u[i]
        weight = 0.0
        for c in reversed(coef):
            weight = weight * x + c
        if weight > lid:
            return None
        if lid * v[i] < weight:
            kept.append(x)
    return kept, len(kept) / len(u), (b - a) * lid * len(kept) / len(u)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        a, b, lid = [float(x) for x in data[at + 2:at + 5]]
        at += 5
        coef = [float(x) for x in data[at:at + k]]
        at += k
        u = [float(x) for x in data[at:at + n]]
        at += n
        v = [float(x) for x in data[at:at + n]]
        at += n
        result = keep_spins(coef, a, b, lid, u, v)
        if result is None:
            print("bad lid")
        else:
            kept, rate, total = result
            print(" ".join(["%d %.9f %.9f" % (len(kept), rate, total)] + ["%.9f" % x for x in kept]))


main()
