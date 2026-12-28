import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    bad = ("nan", "inf", "-inf")
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        means, counts = [], []
        for j in range(d):
            good = [float(data[at + i * d + j]) for i in range(n) if data[at + i * d + j] not in bad]
            counts.append(len(good))
            means.append(sum(good) / len(good) if good else 0.0)
        at += n * d
        print(" ".join("%.6f" % v for v in means))
        print(" ".join(str(c) for c in counts))


main()
