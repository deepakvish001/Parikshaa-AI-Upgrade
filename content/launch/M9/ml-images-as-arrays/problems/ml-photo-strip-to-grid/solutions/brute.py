import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        h, w, m, row, col = data[at:at + 5]
        at += 5
        channels = 1
        while h * w * channels < m:
            channels += 1
        totals = [0] * channels
        asked = []
        for r in range(h):
            for c in range(w):
                for k in range(channels):
                    v = data[at]
                    at += 1
                    totals[k] += v
                    if r == row and c == col:
                        asked.append(v)
        print(h, w, channels)
        print(" ".join("%.6f" % (x / (h * w)) for x in totals))
        print(" ".join(str(v) for v in asked))


main()
