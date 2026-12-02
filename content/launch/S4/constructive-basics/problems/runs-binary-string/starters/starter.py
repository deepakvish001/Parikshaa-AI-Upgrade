import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for c in range(t):
        a, b, x = int(data[1 + 3 * c]), int(data[2 + 3 * c]), int(data[3 + 3 * c])
        # TODO: build a string of a zeros and b ones with exactly x changes, or -1
        out.append("")
    sys.stdout.write("\n".join(out) + "\n")


main()
