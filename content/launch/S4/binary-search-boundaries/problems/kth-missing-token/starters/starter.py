import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    out = []
    for j in range(q):
        k = int(data[2 + n + j])
        # TODO: the k-th positive number that is not in a
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
