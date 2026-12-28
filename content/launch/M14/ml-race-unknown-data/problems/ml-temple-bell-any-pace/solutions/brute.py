import sys


def warp(a, b):
    far = float("inf")
    above = [0.0] + [far] * len(b)
    for x in a:
        here = [far]
        for j, y in enumerate(b):
            here.append((x - y) ** 2 + min(above[j], above[j + 1], here[j]))
        above = here
    return above[-1]


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        _, _, k, per, q = map(int, rows[at].split())
        at += 1
        known = []
        for row in rows[at:at + k * per]:
            name, *values = row.split()
            values = [float(v) for v in values]
            top = max(values)
            known.append((int(name), [v / top for v in values]))
        at += k * per
        out = []
        for row in rows[at:at + q]:
            values = [float(v) for v in row.split()]
            top = max(values)
            values = [v / top for v in values]
            out.append(min((warp(values, other), name) for name, other in known)[1])
        at += q
        print(*out)


main()
