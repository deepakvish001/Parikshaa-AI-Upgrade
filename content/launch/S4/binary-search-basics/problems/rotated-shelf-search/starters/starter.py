import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]   # today's sheet: a sorted list, turned at 1 point
    out = []
    for t in range(q):
        x = int(data[2 + n + t])
        # TODO: the 1-based position of x on the sheet, or -1
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
