import sys
from itertools import product


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d = int(data[at])
        shape = [int(x) for x in data[at + 1:at + 1 + d]]
        q = int(data[at + 1 + d])
        at += d + 2
        n = 1
        for s in shape:
            n *= s
        value = [float(x) for x in data[at:at + n]]
        at += n
        slope = [0.0] * n
        wide = n // shape[0]
        for _ in range(q):
            kind, word = data[at], data[at + 1]
            at += 2
            lens = []
            while True:
                lens.append(int(data[at]))
                at += 1
                if data[at] == ";":
                    at += 1
                    break
            m = 1
            for s in lens:
                m *= s
            chosen = [int(x) for x in data[at:at + m]]
            at += m
            places = []
            if kind == "rows":
                for r in chosen:
                    row = r if r >= 0 else r + shape[0]
                    for c in range(wide):
                        places.append((row * wide + c, word != "none" and int(word) == row))
            else:
                axis = int(word) if int(word) >= 0 else int(word) + d
                for where, r in zip(product(*[range(s) for s in lens]), chosen):
                    spot = list(where)
                    spot[axis] = r if r >= 0 else r + shape[axis]
                    flat = 0
                    for a in range(d):
                        flat = flat * shape[a] + spot[a]
                    places.append((flat, False))
            print(" ".join("%.6f" % value[p] for p, _ in places))
            for p, silent in places:
                if not silent:
                    slope[p] += float(data[at])
                at += 1
        print(" ".join("%.6f" % x for x in slope))


main()
