import sys


def digit_sum(n):
    total = 0
    while n > 0:
        total += n % 10
        n //= 10
    return total


def solve(n, out):
    # Keep replacing n by its digit sum while it has two or more digits.
    steps = 0
    while n >= 10:
        n = digit_sum(n)
        steps += 1  # viz: round
    out.append(f"{n} {steps}")  # viz: print


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(1, t + 1):
        solve(int(data[k]), out)
    sys.stdout.write("\n".join(out) + "\n")


main()
