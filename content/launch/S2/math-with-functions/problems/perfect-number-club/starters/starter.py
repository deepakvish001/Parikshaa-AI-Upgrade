import sys


def proper_divisor_sum(n):
    # Return the sum of the divisors of n that are smaller than n.
    # Tip: walk the pairs (i, n // i) while i * i <= n; remember n = 1.
    # TODO: your code here
    return 0


def classify(n):
    # Return "PERFECT", "ABUNDANT" or "DEFICIENT" by comparing proper_divisor_sum(n) with n.
    # TODO: your code here
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        out.append(classify(n))
    sys.stdout.write("\n".join(out) + "\n")


main()
