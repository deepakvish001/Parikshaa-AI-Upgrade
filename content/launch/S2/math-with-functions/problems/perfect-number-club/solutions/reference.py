import sys


def proper_divisor_sum(n):
    # Sum of the divisors of n that are smaller than n.
    if n == 1:
        return 0
    total = 1  # every n > 1 has the divisor 1; n itself is never added
    i = 2
    while i * i <= n:
        if n % i == 0:
            partner = n // i
            if i == partner:
                total += i  # viz: root
            else:
                total += i + partner  # viz: pair
        i += 1
    return total


def classify(n):
    s = proper_divisor_sum(n)
    if s == n:
        return "PERFECT"
    if s > n:
        return "ABUNDANT"
    return "DEFICIENT"


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        answer = classify(n)
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
