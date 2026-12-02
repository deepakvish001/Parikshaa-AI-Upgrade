import sys


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for j in range(q):
        n, m = int(data[1 + 2 * j]), int(data[2 + 2 * j])
        # TODO: the largest k such that m^k divides n!
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
