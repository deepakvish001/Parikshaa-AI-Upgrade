import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    halls = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]   # (capacity, rent)
    # TODO: prepare what you need from the halls here
    out = []
    for j in range(q):
        g = int(data[2 + 2 * n + j])
        # TODO: the smallest rent among the halls with capacity >= g, or -1
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
