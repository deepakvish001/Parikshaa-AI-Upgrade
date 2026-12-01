import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]   # pole heights in road order
    # TODO: prepare what you need from a here
    out = []
    for k in range(q):
        h = int(data[2 + n + k])
        # TODO: the number of the first pole with height >= h, or -1
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
