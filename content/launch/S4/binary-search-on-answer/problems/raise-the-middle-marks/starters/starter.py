import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(t) for t in data[2:2 + n]]
    out = []
    for t in range(q):
        k = int(data[2 + n + t])
        # TODO: the largest median the class can reach with at most k grace marks
        out.append("0")
    sys.stdout.write("\n".join(out) + "\n")


main()
