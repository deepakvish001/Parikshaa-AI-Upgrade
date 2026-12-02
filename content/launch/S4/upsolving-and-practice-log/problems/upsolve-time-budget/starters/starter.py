import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    t = [int(x) for x in data[2:2 + n]]   # seconds each problem needs
    # TODO: prepare what you need from t here
    out = []
    for j in range(q):
        b = int(data[2 + n + j])
        # TODO: the most problems that fit in b seconds, and their least total time
        out.append("0 0")
    sys.stdout.write("\n".join(out) + "\n")


main()
