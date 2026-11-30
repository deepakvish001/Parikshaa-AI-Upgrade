import sys


def transpose(g):
    # Return a new grid with m rows and n columns: row c of the answer is column c of g.
    n = len(g)
    m = len(g[0])
    t = [[0] * n for _ in range(m)]
    # TODO: your code here
    return t


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = []
    k = 2
    for r in range(n):
        g.append([int(x) for x in data[k:k + m]])
        k += m
    t = transpose(g)
    sys.stdout.write("\n".join(" ".join(map(str, row)) for row in t) + "\n")


main()
