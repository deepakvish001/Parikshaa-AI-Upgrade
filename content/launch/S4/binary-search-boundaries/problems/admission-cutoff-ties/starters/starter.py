import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]   # a[0..n-1], non-increasing
    out = []
    for j in range(q):
        k = int(data[2 + n + j])
        # TODO: the cutoff for k seats and how many students have exactly that score
        out.append("0 0")
    sys.stdout.write("\n".join(out) + "\n")


main()
