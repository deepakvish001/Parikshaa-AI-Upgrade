import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    H = [int(x) for x in data[3:3 + n * m]]   # H[r * m + c]: height of row r, column c (0-based)
    out = []
    pos = 3 + n * m
    for _ in range(q):
        c1, c2 = int(data[pos]), int(data[pos + 1])
        pos += 2
        # TODO: follow the ranger's rule on columns c1..c2 and print the cell it stops on
        out.append("0 0")
    sys.stdout.write("\n".join(out) + "\n")


main()
