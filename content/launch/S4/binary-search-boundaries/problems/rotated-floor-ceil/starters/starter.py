import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]   # the weights in the order of the stand: a sorted list, turned at 1 point
    # TODO: prepare what you need from a here
    out = []
    for t in range(q):
        x = int(data[2 + n + t])
        # TODO: the heaviest weight <= x and the lightest weight >= x, or -1 for a missing side
        out.append("0 0")
    sys.stdout.write("\n".join(out) + "\n")


main()
