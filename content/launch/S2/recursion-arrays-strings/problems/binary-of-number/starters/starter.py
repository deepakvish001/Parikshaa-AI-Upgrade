import sys

sys.setrecursionlimit(20000)


def to_binary(n, bits):
    # Add the binary digits of n to the list bits, as strings "0" / "1", using recursion.
    # First the bits of n // 2 (only if n >= 2), then the last bit n % 2: add it AFTER the call.
    # 0 must give "0".
    # TODO: your code here
    return


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        bits = []
        to_binary(n, bits)
        out.append("".join(bits))
    sys.stdout.write("\n".join(out) + "\n")


main()
