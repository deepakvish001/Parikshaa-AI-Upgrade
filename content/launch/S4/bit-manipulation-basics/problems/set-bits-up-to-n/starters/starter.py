import sys


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for k in range(q):
        n = int(data[1 + k])
        # TODO: the total number of 1 bits in the page numbers 1..n
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
