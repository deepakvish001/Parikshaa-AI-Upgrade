import sys

sys.setrecursionlimit(20000)


def to_binary(n, bits):
    # Recursive case first: the bits of n // 2 come before the last bit.
    if n >= 2:
        to_binary(n // 2, bits)
    # Print after the call: the deepest call (the first bit) adds its digit first.
    bit = n % 2
    bits.append(str(bit))  # viz: bit


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        bits = []
        to_binary(n, bits)
        line = "".join(bits)
        out.append(line)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
