import sys


def fits(side, k, s, p):
    count, start = 0, -p
    while start + k <= side + p:
        count += 1
        start += s
    return count


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        c, h, w, q = map(int, rows[at].split())
        layers = [r.split() for r in rows[at + 1:at + 1 + q]]
        at += 1 + q
        flat = None
        bad = 0
        for j, layer in enumerate(layers, 1):
            kind, v = layer[0], [int(x) for x in layer[1:]]
            if kind == "dense":
                if flat is None or flat != v[0]:
                    bad = j
                    break
                flat = v[1]
                print(flat)
                continue
            if flat is not None:
                bad = j
                break
            if kind == "flatten":
                flat = c * h * w
                print(flat)
                continue
            if kind == "conv":
                if v[0] != c:
                    bad = j
                    break
                new, k, s, p = v[1:]
            else:
                new, k, s, p = c, v[0], v[1], 0
            a, b = fits(h, k, s, p), fits(w, k, s, p)
            if a == 0 or b == 0:
                bad = j
                break
            c, h, w = new, a, b
            print(c, h, w)
        print("layer %d cannot work" % bad if bad else "all layers work")


main()
