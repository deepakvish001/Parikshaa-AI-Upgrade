import sys

MOD = 1000000007


def fib(n):
    r00, r01, r10, r11 = 1, 0, 0, 1
    b00, b01, b10, b11 = 1, 1, 1, 0
    while n > 0:
        if n & 1:
            r00, r01, r10, r11 = ((r00 * b00 + r01 * b10) % MOD, (r00 * b01 + r01 * b11) % MOD,
                                  (r10 * b00 + r11 * b10) % MOD, (r10 * b01 + r11 * b11) % MOD)
        b00, b01, b10, b11 = ((b00 * b00 + b01 * b10) % MOD, (b00 * b01 + b01 * b11) % MOD,
                              (b10 * b00 + b11 * b10) % MOD, (b10 * b01 + b11 * b11) % MOD)
        n >>= 1
    # Mistake: the top-left entry of B^n is F(n + 1), not F(n)
    return r00


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    sys.stdout.write("\n".join(str(fib(int(data[1 + k]))) for k in range(q)) + "\n")


main()
