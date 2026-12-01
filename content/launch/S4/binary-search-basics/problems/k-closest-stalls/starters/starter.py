import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]   # stall positions, sorted
    out = []
    pos = 2 + n
    for _ in range(q):
        x, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        # TODO: the k stalls closest to x, in increasing position
        out.append("0")
    sys.stdout.write("\n".join(out) + "\n")


main()
