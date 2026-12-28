import sys


def doubled(values):
    out = []
    for v in values:
        below = same = 0
        for w in values:
            if w < v:
                below += 1
            elif w == v:
                same += 1
        out.append(2 * below + same + 1)
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        a = doubled([float(v) for v in data[at + 1:at + 1 + n]])
        b = doubled([float(v) for v in data[at + 1 + n:at + 1 + 2 * n]])
        at += 1 + 2 * n
        top = n * sum(x * y for x, y in zip(a, b)) - sum(a) * sum(b)
        va = n * sum(x * x for x in a) - sum(a) ** 2
        vb = n * sum(y * y for y in b) - sum(b) ** 2
        print("%.6f" % (top / (va * vb) ** 0.5 if va and vb else 0.0))


main()
