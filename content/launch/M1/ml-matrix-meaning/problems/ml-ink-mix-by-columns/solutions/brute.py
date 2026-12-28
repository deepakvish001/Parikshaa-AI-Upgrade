import sys


def ink_tray(inks, amounts):
    tray = [0.0] * len(inks)
    for j in range(len(amounts)):
        for i in range(len(inks)):
            tray[i] += inks[i][j] * amounts[j]
    return tray


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        p, n = int(data[at]), int(data[at + 1])
        at += 2
        inks = []
        for _ in range(p):
            inks.append([float(x) for x in data[at:at + n]])
            at += n
        amounts = [float(x) for x in data[at:at + n]]
        at += n
        print(" ".join("%.6f" % v for v in ink_tray(inks, amounts)))


main()
