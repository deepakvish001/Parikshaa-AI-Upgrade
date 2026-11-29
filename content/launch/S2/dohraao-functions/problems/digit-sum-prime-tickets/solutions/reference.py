import sys


def digit_sum(n):
    # Add the last digit, then drop it, until no digits are left.
    total = 0
    while n > 0:
        total += n % 10
        n //= 10
    return total


def is_prime(x):
    # 0 and 1 are not prime. Then try every d with d * d <= x.
    if x < 2:
        return False
    d = 2
    while d * d <= x:
        if x % d == 0:
            return False
        d += 1
    return True


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(1, t + 1):
        n = int(data[k])
        s = digit_sum(n)  # viz: sum
        lucky = is_prime(s)  # viz: check
        verdict = "LUCKY" if lucky else "PLAIN"
        out.append(verdict)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
