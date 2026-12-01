import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    A = [int(x) for x in data[3:3 + n]]           # gate A's serials, sorted
    B = [int(x) for x in data[3 + n:3 + n + m]]   # gate B's serials, sorted
    out = []
    pos = 3 + n + m
    for _ in range(q):
        a, b, k = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        # TODO: the k-th smallest of A[0..a-1] and B[0..b-1]
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
