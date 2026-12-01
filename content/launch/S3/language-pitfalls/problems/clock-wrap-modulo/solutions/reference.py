import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    m = int(data[1])
    # Python's % already returns a value in 0..m-1 for m > 0, even when the left side is
    # negative, and its integers never overflow. pos stays below m after every move.
    pos = 0
    for i in range(1, n + 1):
        k = int(data[1 + i])
        pos = (pos + k) % m
        out.append(str(pos))                                                   # viz: move
    sys.stdout.write("\n".join(out) + "\n")


main()
