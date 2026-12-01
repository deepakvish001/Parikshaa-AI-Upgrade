import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    g = [[int(data[3 + r * m + c]) for c in range(m)] for r in range(n)]   # g[shelf][slot]
    out = []
    pos = 3 + n * m
    for t in range(q):
        x = int(data[pos + t])
        # TODO: "shelf slot" (1-based) of x, or -1
        out.append("0")
    sys.stdout.write("\n".join(out) + "\n")


main()
