import sys


def turn_knobs(mix, knobs, side):
    out = []
    for i, row in enumerate(mix):
        new = []
        for j, v in enumerate(row):
            if side == "L":
                new.append(v * knobs[i])
            else:
                new.append(v * knobs[j])
        out.append(new)
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, side = int(data[at]), int(data[at + 1]), data[at + 2]
        at += 3
        mix = []
        for _ in range(m):
            mix.append([float(x) for x in data[at:at + n]])
            at += n
        size = m if side == "L" else n
        knobs = [float(x) for x in data[at:at + size]]
        at += size
        for row in turn_knobs(mix, knobs, side):
            print(" ".join("%.6f" % v for v in row))


main()
