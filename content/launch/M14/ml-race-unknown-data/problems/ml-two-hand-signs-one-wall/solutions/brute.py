import sys


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def flat(photo, side):
    # The three parts of the sheet are at right angles to each other on a full square.
    mid = (side - 1) / 2.0
    for part in ([1.0] * side * side,
                 [x - mid for _ in range(side) for x in range(side)],
                 [y - mid for y in range(side) for _ in range(side)]):
        s = dot(photo, part) / dot(part, part)
        photo = [p - s * v for p, v in zip(photo, part)]
    return photo


def unit(a):
    size = dot(a, a) ** 0.5 + 1e-12
    return [x / size for x in a]


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        _, _, side, k, per, q = map(int, rows[at].split())
        at += 1
        mean = [[0.0] * (side * side) for _ in range(k)]
        for row in rows[at:at + k * per]:
            name, *values = row.split()
            values = flat([float(v) for v in values], side)
            mean[int(name)] = [a + b / per for a, b in zip(mean[int(name)], values)]
        at += k * per
        moved = []
        for c in range(k):
            for right in (-1, 0, 1):
                for down in (-1, 0, 1):
                    copy = []
                    for y in range(side):
                        for x in range(side):
                            a = min(side - 1, max(0, y - down))
                            b = min(side - 1, max(0, x - right))
                            copy.append(mean[c][a * side + b])
                    moved.append((c, unit(flat(copy, side))))
        for row in rows[at:at + q]:
            photo = flat([float(v) for v in row.split()], side)
            first, sheet = max(moved, key=lambda m: dot(photo, m[1]))
            s = dot(photo, sheet)
            rest = [p - s * v for p, v in zip(photo, sheet)]
            second = max((m for m in moved if m[0] != first), key=lambda m: dot(rest, m[1]))[0]
            print(first, second)
        at += q


main()
