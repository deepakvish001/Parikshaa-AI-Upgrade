import sys


def count_digits(n):
    # Drop the last digit until nothing is left. Zeros inside n count as digits too.
    count = 0
    while n > 0:
        count += 1
        n //= 10
    return count


def power(base, exp):
    # Multiply base into result exp times. power(x, 0) = 1.
    result = 1
    for _ in range(exp):
        result *= base
    return result


def digit_power_sum(n):
    # Every digit raised to the number of digits, all added up.
    k = count_digits(n)  # viz: count
    total = 0
    while n > 0:
        total += power(n % 10, k)
        n //= 10
    return total


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for i in range(1, t + 1):
        n = int(data[i])
        s = digit_power_sum(n)  # viz: sum
        verdict = "YES" if s == n else "NO"
        out.append(verdict)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
