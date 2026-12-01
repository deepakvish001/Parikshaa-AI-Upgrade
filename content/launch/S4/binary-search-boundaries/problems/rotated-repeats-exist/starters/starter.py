import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    # TODO: prepare what you need from a here
    out = []
    for k in range(q):
        x = int(data[2 + n + k])
        # TODO: is some tray priced exactly x?
        out.append("NO")
    sys.stdout.write("\n".join(out) + "\n")


main()
