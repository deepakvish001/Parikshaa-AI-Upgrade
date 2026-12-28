import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, E, M = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        bias = 2 ** (E - 1) - 1
        sizes = []
        for e in range(2 ** E):
            for f in range(2 ** M):
                if e == 0:
                    sizes.append(f / 2 ** M * 2.0 ** (1 - bias))
                else:
                    sizes.append((1 + f / 2 ** M) * 2.0 ** (e - bias))
        values, codes = [], []
        for word in data[at:at + n]:
            v = float(word)
            best = min(range(len(sizes)), key=lambda c: (abs(sizes[c] - abs(v)), c % 2))
            values.append(-sizes[best] if v < 0 else sizes[best])
            codes.append(best + 2 ** (E + M) if v < 0 else best)
        at += n
        print(" ".join("%.9f" % v for v in values))
        print(" ".join(map(str, codes)))


main()
