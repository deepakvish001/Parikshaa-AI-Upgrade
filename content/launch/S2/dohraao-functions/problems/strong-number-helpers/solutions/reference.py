import sys


def factorial(d):
    # 0! = 1 and 1! = 1: the loop does not run, and result stays 1.
    result = 1
    for k in range(2, d + 1):
        result *= k
    return result


def digit_factorial_sum(n):
    total = 0
    while n > 0:
        d = n % 10
        total += factorial(d)  # viz: digit
        n //= 10
    return total


def is_strong(n):
    # Compare with n itself, which this function still has unchanged.
    return digit_factorial_sum(n) == n


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(1, t + 1):
        n = int(data[k])
        answer = "YES" if is_strong(n) else "NO"
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
