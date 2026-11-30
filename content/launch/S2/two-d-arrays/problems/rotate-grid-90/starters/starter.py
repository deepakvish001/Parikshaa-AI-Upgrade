import sys


def rotate_clockwise(g):
    # g has n rows and m columns. Return a NEW grid with m rows and n columns:
    # g turned 90 degrees to the right (clockwise).
    n = len(g)
    m = len(g[0])
    res = [[0] * n for _ in range(m)]
    # TODO: your code here
    return res


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = []
    k = 2
    for r in range(n):
        g.append([int(x) for x in data[k:k + m]])
        k += m
    res = rotate_clockwise(g)
    sys.stdout.write("\n".join(" ".join(map(str, row)) for row in res) + "\n")


main()
