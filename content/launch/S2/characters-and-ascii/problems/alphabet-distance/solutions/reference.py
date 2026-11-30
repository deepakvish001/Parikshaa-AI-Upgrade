import sys


def forward_distance(a, b):
    # Steps forward from a to b on a circle of 26 letters; + 26 keeps the difference from going negative.
    pa = ord(a) - ord("a")
    pb = ord(b) - ord("a")
    dist = (pb - pa + 26) % 26  # viz: dist
    return dist


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a = data[1 + 2 * k].decode()
        b = data[2 + 2 * k].decode()
        out.append(str(forward_distance(a, b)))
    sys.stdout.write("\n".join(out) + "\n")


main()
