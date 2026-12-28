import sys


def main():
    rows = sys.stdin.read().split("\n")
    at = 1

    def show(shape, flat):
        print(*([len(shape)] + shape))
        print(" ".join("%.6f" % (v + 0.0) for v in flat))

    for _ in range(int(rows[0])):
        shape = [int(v) for v in rows[at].split()][1:]
        x = [float(v) for v in rows[at + 1].split()]
        q = int(rows[at + 2])
        at += 3
        d = len(shape)
        slope = [0.0] * len(x)
        for _ in range(q):
            words = rows[at].split()
            seed = [float(v) for v in rows[at + 1].split()]
            at += 2
            gone = set(range(d)) if words[2] == "all" else {int(w) + d if int(w) < 0 else int(w) for w in words[2:]}
            group = []
            for c in range(len(x)):
                rest, g, step = c, 0, 1
                for i in range(d - 1, -1, -1):
                    if i not in gone:
                        g += rest % shape[i] * step
                        step *= shape[i]
                    rest //= shape[i]
                group.append(g)
            total, count = [0.0] * len(seed), [0] * len(seed)
            for c, g in enumerate(group):
                total[g] += x[c]
                count[g] += 1
            if words[0] == "sum":
                count = [1] * len(seed)
            if words[1] == "1":
                left = [1 if i in gone else s for i, s in enumerate(shape)]
            else:
                left = [s for i, s in enumerate(shape) if i not in gone]
            show(left, [v / n for v, n in zip(total, count)])
            for c, g in enumerate(group):
                slope[c] += seed[g] / count[g]
        show(shape, slope)


main()
