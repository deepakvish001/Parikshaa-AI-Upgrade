import sys


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    pos = 1
    for _ in range(q):
        w, u = int(data[pos]), int(data[pos + 1])
        pos += 2
        full = (1 << w) - 1  # w ones: 255, 65535 or 4294967295
        # Bits are numbered from 0. The sign bit is bit w - 1, worth -2^(w - 1) in two's complement.
        if (u >> (w - 1)) & 1:
            s = u - (1 << w)  # viz: neg
        else:
            s = u  # viz: pos
        # ~u flips every bit. Python's ~ would also flip the endless leading zeros, so keep w bits only.
        v = u ^ full  # viz: flip
        out.append(f"{s} {v}")
    sys.stdout.write("\n".join(out) + "\n")


main()
