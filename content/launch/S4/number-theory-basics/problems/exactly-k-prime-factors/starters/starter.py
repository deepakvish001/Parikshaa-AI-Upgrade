import sys


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for j in range(q):
        n, k = int(data[1 + 2 * j]), int(data[2 + 2 * j])
        # TODO: how many x from 1 to n have exactly k distinct prime factors
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
