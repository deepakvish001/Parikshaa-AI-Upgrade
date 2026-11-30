import sys


def digit_sum(n):
    # Add the last digit, then drop it, until no digits are left.
    # The loop runs while n > 0, so the first (leftmost) digit is added too.
    total = 0
    while n > 0:
        total += n % 10
        n //= 10
    return total


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        a, b = int(data[pos]), int(data[pos + 1])
        pos += 2
        sa = digit_sum(a)
        sb = digit_sum(b)  # viz: sums
        if sa > sb:
            verdict = "FIRST"
        elif sa < sb:
            verdict = "SECOND"
        else:
            verdict = "EQUAL"
        out.append(verdict)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
