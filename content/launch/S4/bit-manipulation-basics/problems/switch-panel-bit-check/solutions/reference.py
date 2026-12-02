import sys


def main():
    data = sys.stdin.buffer.read().split()
    x, q = int(data[0]), int(data[1])
    out = []
    for t in range(q):
        i = int(data[2 + t])
        # Move bit i down to place 0, then keep only that last bit.
        shifted = x >> i
        bit = shifted & 1  # viz: check
        out.append("ON" if bit == 1 else "OFF")
    sys.stdout.write("\n".join(out) + "\n")


main()
