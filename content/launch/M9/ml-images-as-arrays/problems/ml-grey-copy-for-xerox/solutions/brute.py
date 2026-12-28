import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        h, w, channels = int(data[at]), int(data[at + 1]), int(data[at + 2])
        red, green, blue = (float(x) for x in data[at + 3:at + 6])
        at += 6
        for _ in range(h):
            row = []
            for _ in range(w):
                if channels == 1:
                    row.append(float(data[at]))
                else:
                    row.append(red * int(data[at]) + green * int(data[at + 1]) + blue * int(data[at + 2]))
                at += channels
            print(" ".join("%.4f" % v for v in row))


main()
