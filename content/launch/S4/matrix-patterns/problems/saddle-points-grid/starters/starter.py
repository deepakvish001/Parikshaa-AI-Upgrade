import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = [[int(v) for v in data[2 + i * m:2 + (i + 1) * m]] for i in range(n)]
    out = []
    # TODO: add "row column" (1-based) for every fair stall, in row-major order
    if not out:
        out.append("NONE")
    sys.stdout.write("\n".join(out) + "\n")


main()
