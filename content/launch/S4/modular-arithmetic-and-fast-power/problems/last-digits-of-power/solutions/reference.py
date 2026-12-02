import sys


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for i in range(q):
        a = int(data[1 + 3 * i])
        b = int(data[2 + 3 * i])
        k = int(data[3 + 3 * i])
        m = 10 ** k  # the last k digits of x are x % 10^k, and m <= 10^9
        base = a % m  # a can be 10^18: reduce it first, so base < 10^9
        result = 1 % m  # x^0 = 1, and the statement says 0^0 = 1 too
        e = b
        while e > 0:
            if e % 2 == 1:
                result = result * base % m  # viz: take
            base = base * base % m  # viz: square
            e //= 2
        line = str(result).zfill(k)  # viz: print
        out.append(line)
    sys.stdout.write("\n".join(out) + "\n")


main()
