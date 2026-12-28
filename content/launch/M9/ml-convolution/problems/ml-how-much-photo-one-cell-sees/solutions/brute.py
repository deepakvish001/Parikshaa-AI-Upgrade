import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, L, q = data[at:at + 3]
        at += 3
        layers = []
        for _ in range(L):
            layers.append(data[at:at + 4])
            at += 4
        cells = data[at:at + q]
        at += q
        sizes = [n]
        for k, s, p, d in layers:
            sizes.append((sizes[-1] + 2 * p - d * (k - 1) - 1) // s + 1)

        def ends(cell):
            lo = hi = cell
            for k, s, p, d in reversed(layers):
                lo = lo * s - p
                hi = hi * s - p + d * (k - 1)
            return lo, hi

        a, b = ends(0)
        a2, _ = ends(1)
        print("%d %d %d %.6f" % (sizes[-1], b - a + 1, a2 - a, (a + b) / 2))
        for cell in cells:
            seen = {cell}
            for m, (k, s, p, d) in zip(reversed(sizes[:-1]), reversed(layers)):
                back = set()
                for i in seen:
                    for u in range(k):
                        place = i * s - p + d * u
                        if 0 <= place < m:
                            back.add(place)
                seen = back
            print(min(seen) if seen else -1, max(seen) if seen else -1)


main()
