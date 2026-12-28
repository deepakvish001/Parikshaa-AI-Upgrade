import sys


def main():
    data = open(sys.argv[1]).read().split()
    want = open(sys.argv[2]).read().split()
    got = open(sys.argv[3]).read().split()
    at, place = 1, 0
    sizes = []
    for _ in range(int(data[0])):
        n, d, q = (int(x) for x in data[at:at + 3])
        at += 3 + n * (d + 1) + q * d
        sizes.append(q)
    if len(got) != sum(sizes):
        print("expected %d predictions, found %d" % (sum(sizes), len(got)))
        return 1
    if any(v not in ("0", "1") for v in got):
        print("a prediction is not 0 or 1")
        return 1
    for i, q in enumerate(sizes):
        right = sum(1 for a, b in zip(want[place:place + q], got[place:place + q]) if a == b)
        place += q
        if right * 10 < q * 9:
            print("case %d: %d of %d right, the bar is 90 of 100" % (i + 1, right, q))
            return 1
    return 0


sys.exit(main())
