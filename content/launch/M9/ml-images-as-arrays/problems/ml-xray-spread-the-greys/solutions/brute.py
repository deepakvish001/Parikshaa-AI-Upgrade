import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        h, w = data[at], data[at + 1]
        flat = data[at + 2:at + 2 + h * w]
        at += 2 + h * w
        greys = sorted(set(flat))
        lowest = flat.count(greys[0])
        new = {}
        for v in greys:
            if len(greys) == 1:
                new[v] = v
                continue
            upto = sum(1 for x in flat if x <= v)
            whole, rest = divmod(255 * (upto - lowest), len(flat) - lowest)
            new[v] = whole + 1 if rest + rest >= len(flat) - lowest else whole
        print(" ".join("%d:%d" % (v, flat.count(v)) for v in greys))
        for r in range(h):
            print(" ".join(str(new[x]) for x in flat[r * w:r * w + w]))


main()
