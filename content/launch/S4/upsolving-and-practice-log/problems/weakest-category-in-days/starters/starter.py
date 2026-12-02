import sys

NAMES = ["misread", "edge-case", "overflow", "algorithm", "implementation", "time-limit"]


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [0] + [int(x) for x in data[2:2 + n]]   # a[1..n], each 1..6
    # TODO: prepare what you need from a here
    out = []
    pos = 2 + n
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        # TODO: the most frequent category among the entries l..r, and its count
        out.append(NAMES[0] + " 0")
    sys.stdout.write("\n".join(out) + "\n")


main()
