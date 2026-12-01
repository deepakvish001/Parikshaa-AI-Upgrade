import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    a = data[2:2 + n]   # the names of the sorted book
    out = []
    pos = 2 + n
    for _ in range(q):
        x, y = data[pos], data[pos + 1]
        pos += 2
        # TODO: the number of lines from the first x to the last y, or 0
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
