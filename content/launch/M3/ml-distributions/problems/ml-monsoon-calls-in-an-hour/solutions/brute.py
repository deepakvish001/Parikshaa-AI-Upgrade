import sys


def call_chances(rate, hours, k):
    mu = rate * hours
    top = int(mu)
    weight = {top: 1.0}
    j, w = top, 1.0
    while w > 1e-30:
        j += 1
        w *= mu / j
        weight[j] = w
    j, w = top, 1.0
    while j > 0 and w > 1e-30:
        w *= j / mu
        j -= 1
        weight[j] = w
    total = sum(weight.values())
    exact, at_most = [], []
    for want in k:
        exact.append(weight.get(want, 0.0) / total)
        at_most.append(sum(v for c, v in weight.items() if c <= want) / total)
    return exact, at_most


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        rate, hours, m = float(data[at]), float(data[at + 1]), int(data[at + 2])
        at += 3
        k = [int(v) for v in data[at:at + m]]
        at += m
        for e, a in zip(*call_chances(rate, hours, k)):
            print("%.6f %.6f" % (e, a))


main()
