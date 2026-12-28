import sys


def peak(xs, usual, spread, noise):
    lo, hi = min(xs + [usual]), max(xs + [usual])
    for _ in range(90):
        mid = (lo + hi) / 2
        slope = (usual - mid) / spread ** 2
        for x in xs:
            slope += (x - mid) / noise ** 2
        if slope > 0:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, g = int(data[at]), int(data[at + 1])
        usual, spread, noise = (float(x) for x in data[at + 2:at + 5])
        at += 5
        train = [int(x) for x in data[at:at + n]]
        at += n
        delay = [float(x) for x in data[at:at + n]]
        at += n
        best, trust = [], []
        for j in range(g):
            xs = [x for k, x in zip(train, delay) if k == j]
            here = peak(xs, usual, spread, noise)
            best.append(here)
            trust.append(peak([x + 1 for x in xs], usual, spread, noise) - here)
        print(" ".join("%.6f" % x for x in best))
        print(" ".join("%.6f" % x for x in trust))


main()
