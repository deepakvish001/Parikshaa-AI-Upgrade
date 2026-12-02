import sys


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    pos = 1
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        # TODO: the AND of every day number from l to r
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
