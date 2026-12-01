import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    g = [[int(v) for v in data[3 + i * m:3 + (i + 1) * m]] for i in range(n)]
    out = []
    pos = 3 + n * m
    for _ in range(q):
        x = int(data[pos])
        pos += 1
        # TODO: count the cells of g that are <= x
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
