import sys

ODD = 0xAAAAAAAA  # 1010...10: bits 1, 3, 5, ..., 31 (bits are numbered from 0)
EVEN = 0x55555555  # 0101...01: bits 0, 2, 4, ..., 30


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for t in range(1, q + 1):
        x = int(data[t])
        odd_part = x & ODD
        even_part = x & EVEN  # viz: split
        # Odd bits move 1 place down, even bits 1 place up. Every bit stays inside bits 0..31.
        y = (odd_part >> 1) | (even_part << 1)  # viz: join
        out.append(str(y))
    sys.stdout.write("\n".join(out) + "\n")


main()
