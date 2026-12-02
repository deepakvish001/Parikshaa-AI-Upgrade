import sys

MOD = 1000000007


def fib(n):
    # F(n) mod MOD is the top-right entry of B^n, where B = [[1, 1], [1, 0]].
    # R and B are 2 x 2 matrices kept as 4 numbers each, every entry below MOD.
    r00, r01, r10, r11 = 1, 0, 0, 1   # R = the identity matrix
    b00, b01, b10, b11 = 1, 1, 1, 0   # B = [[1, 1], [1, 0]]
    while n > 0:
        if n & 1:   # this bit of n is 1: R = R * B
            r00, r01, r10, r11 = ((r00 * b00 + r01 * b10) % MOD, (r00 * b01 + r01 * b11) % MOD,
                                  (r10 * b00 + r11 * b10) % MOD, (r10 * b01 + r11 * b11) % MOD)
        # B = B * B, ready for the next bit
        b00, b01, b10, b11 = ((b00 * b00 + b01 * b10) % MOD, (b00 * b01 + b01 * b11) % MOD, (b10 * b00 + b11 * b10) % MOD, (b10 * b01 + b11 * b11) % MOD)   # viz: square
        n >>= 1
    return r01


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for k in range(q):
        x = int(data[1 + k])
        ans = fib(x)   # viz: ans
        out.append(ans)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
