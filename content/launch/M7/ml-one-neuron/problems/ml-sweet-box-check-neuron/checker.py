import sys


def main():
    data = open(sys.argv[1]).read().split()
    right = open(sys.argv[2]).read().split("\n")
    said = open(sys.argv[3]).read().rstrip().split("\n")
    sizes, at = [], 1
    for _ in range(int(data[0])):
        n, d, m = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3 + n * (d + 1) + m * d
        sizes.append(m)
    if len(said) != len(sizes):
        print("expected %d lines, found %d" % (len(sizes), len(said)))
        return 1
    good = 0
    for c, m in enumerate(sizes):
        a, e = said[c].split(), right[c].split()
        if len(a) != m:
            print("case %d: expected %d predictions, found %d" % (c + 1, m, len(a)))
            return 1
        if any(v not in ("0", "1") for v in a):
            print("case %d: a prediction must be 0 or 1" % (c + 1))
            return 1
        good += sum(1 for u, v in zip(a, e) if u == v)
    total = sum(sizes)
    if good * 10 < total * 9:
        print("%d of %d new boxes are right, 90 percent are needed" % (good, total))
        return 1
    return 0


sys.exit(main())
