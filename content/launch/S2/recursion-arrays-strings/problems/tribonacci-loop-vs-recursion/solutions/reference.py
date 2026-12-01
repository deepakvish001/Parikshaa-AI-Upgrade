import sys

MOD = 1000000007


def trib_mod(n):
    # The first three values are given: T(0) = 0, T(1) = 1, T(2) = 1.
    if n < 3:
        return 0 if n == 0 else 1  # viz: small
    # Keep only the last three values: a = T(i - 3), b = T(i - 2), c = T(i - 1).
    a, b, c = 0, 1, 1
    for i in range(3, n + 1):
        nxt = (a + b + c) % MOD  # viz: step
        # Slide the window one place: the oldest value is no longer needed.
        a, b, c = b, c, nxt
    return c


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        answer = trib_mod(n)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
