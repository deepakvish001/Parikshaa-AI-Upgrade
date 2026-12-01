import sys


def solve(y):
    # TODO: return 2 numbers: the latest year before y whose digits are all different
    # (or -1 if there is none) and the earliest such year after y.
    return -1, -1


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(1, t + 1):
        a, b = solve(int(data[k]))
        out.append(f"{a} {b}")
    sys.stdout.write("\n".join(out) + "\n")


main()
