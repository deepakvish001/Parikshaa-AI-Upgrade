import sys


# Wrong: starts result at d instead of 1. That is right for 1 to 9, but 0! comes out as 0,
# so 40585 (which has a 0 digit) is not found.
def factorial(d):
    result = d
    for k in range(1, d):
        result *= k
    return result


def digit_factorial_sum(n):
    total = 0
    while n > 0:
        total += factorial(n % 10)
        n //= 10
    return total


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join("YES" if digit_factorial_sum(int(data[k])) == int(data[k]) else "NO" for k in range(1, t + 1)))
