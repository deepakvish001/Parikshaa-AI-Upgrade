import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        h, w, c = int(data[at]), int(data[at + 1]), int(data[at + 2])
        bright, contrast, gamma = int(data[at + 3]), float(data[at + 4]), float(data[at + 5])
        at += 6
        for _ in range(h):
            row = []
            for _ in range(w * c):
                v = 128 + contrast * (int(data[at]) + bright - 128)
                at += 1
                if v < 0:
                    v = 0.0
                elif v > 255:
                    v = 255.0
                row.append("%.6f" % (255 * (v / 255) ** gamma))
            print(" ".join(row))


main()
