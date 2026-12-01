import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    grid = [[int(data[3 + i * m + j]) for j in range(m)] for i in range(n)]
    # TODO: turn every ring k steps clockwise
    out = []
    for i in range(n):
        out.append(" ".join(map(str, grid[i])))
    sys.stdout.write("\n".join(out) + "\n")


main()
