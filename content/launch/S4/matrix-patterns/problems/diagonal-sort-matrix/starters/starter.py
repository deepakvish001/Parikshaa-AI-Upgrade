import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = [[int(x) for x in data[2 + i * m:2 + (i + 1) * m]] for i in range(n)]
    # TODO: sort every slant (i - j fixed) in increasing order going down
    out = []
    for i in range(n):
        out.append(" ".join(map(str, g[i])))
    sys.stdout.write("\n".join(out) + "\n")


main()
