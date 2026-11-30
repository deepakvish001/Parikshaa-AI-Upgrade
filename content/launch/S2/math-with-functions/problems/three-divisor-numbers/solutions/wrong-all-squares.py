import math
import sys


# Wrong: sees that 4, 9 and 25 are squares and counts every perfect square
# up to n. But 1 has one divisor and 16 = 4 * 4 has five (1, 2, 4, 8, 16):
# only squares of PRIMES have exactly three.
def count_three_divisors(n):
    return math.isqrt(n)


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(count_three_divisors(int(data[1 + k]))) for k in range(t)))
