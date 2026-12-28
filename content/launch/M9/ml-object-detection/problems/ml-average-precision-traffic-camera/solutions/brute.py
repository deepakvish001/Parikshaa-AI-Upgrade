import sys


def share(a, b):
    w = min(a[2], b[2]) - max(a[0], b[0])
    h = min(a[3], b[3]) - max(a[1], b[1])
    if w <= 0 or h <= 0:
        return 0.0
    return w * h / ((a[2] - a[0]) * (a[3] - a[1]) + (b[2] - b[0]) * (b[3] - b[1]) - w * h)


def one_ap(truths, found, c, line, mode):
    good = sum(1 for v in truths if v[1] == c and v[2] == 0)
    if good == 0:
        return -1.0
    order = sorted((-f[6], i) for i, f in enumerate(found) if f[1] == c)
    taken = set()
    right = wrong = 0
    steps = []
    for _, i in order:
        f = found[i]
        best, near_hard = None, False
        for k, v in enumerate(truths):
            if v[0] != f[0] or v[1] != c:
                continue
            o = share(v[3:7], f[2:6])
            if o < line:
                continue
            if v[2] == 1:
                near_hard = True
            elif k not in taken and (best is None or o > best[0]):
                best = (o, k)
        if best is not None:
            taken.add(best[1])
            right += 1
        elif near_hard:
            continue
        else:
            wrong += 1
        steps.append((right, right / (right + wrong)))

    def q(num, den):
        return max([p for r, p in steps if r * den >= num * good], default=0.0)

    if mode == "grid":
        return sum(q(j, 100) for j in range(101)) / 101
    return sum(q(k, good) for k in range(1, good + 1)) / good


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        nt, nd, classes, nl = (int(v) for v in data[at:at + 4])
        mode = data[at + 4]
        at += 5
        lines = [float(v) for v in data[at:at + nl]]
        at += nl
        truths = [[int(v) for v in data[at + 7 * i:at + 7 * i + 7]] for i in range(nt)]
        at += 7 * nt
        found = [[int(v) for v in data[at + 7 * i:at + 7 * i + 6]] + [float(data[at + 7 * i + 6])] for i in range(nd)]
        at += 7 * nd
        every = []
        for c in range(classes):
            row = [one_ap(truths, found, c, x, mode) for x in lines]
            print(" ".join("%.8f" % v for v in row))
            if row[0] >= 0:
                every += row
        print("%.8f" % (sum(every) / len(every) if every else 0.0))


main()
