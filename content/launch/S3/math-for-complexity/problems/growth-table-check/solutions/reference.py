import sys

out = []


def power_fits(n, B):
    # Is 2^n <= B? Double p one step at a time and stop as soon as it would pass B.
    p = 1
    for k in range(n):
        if p > B // 2:
            return False
        p = p * 2                  # viz: power
    return True


def factorial_fits(n, B):
    # Is n! <= B? Multiply by 2, 3, ... and stop as soon as the next product would pass B.
    f = 1
    for i in range(2, n + 1):
        if f > B // i:
            return False
        f = f * i                  # viz: fact
    return True


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for q in range(t):
        n = int(data[1 + 2 * q])
        B = int(data[2 + 2 * q])
        L = n.bit_length()
        fits = [
            n <= B,
            n * L <= B,
            n <= B // n,
            n * n <= B // n,
            power_fits(n, B),
            factorial_fits(n, B),
        ]
        out.append(" ".join("YES" if x else "NO" for x in fits))     # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
