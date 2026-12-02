import sys


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for i in range(1, q + 1):
        n = int(data[i])
        # TODO: d(1) + d(2) + ... + d(n)
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
