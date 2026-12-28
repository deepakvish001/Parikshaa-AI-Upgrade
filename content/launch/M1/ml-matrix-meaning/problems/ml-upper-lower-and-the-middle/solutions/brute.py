import sys


def board_shape(A):
    names = {"identity", "diagonal", "upper", "lower"}
    size = 1.0
    for i, row in enumerate(A):
        for j, v in enumerate(row):
            if i == j:
                size *= v
                if abs(v - 1) > 1e-9:
                    names.discard("identity")
            elif abs(v) > 1e-9:
                names.discard("identity")
                names.discard("diagonal")
                names.discard("upper" if i > j else "lower")
    for name in ("identity", "diagonal", "upper", "lower"):
        if name in names:
            return name, size
    return "none", 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        A = []
        for _ in range(n):
            A.append([float(x) for x in data[at:at + n]])
            at += n
        name, size = board_shape(A)
        print("%s %.6f" % (name, size))


main()
