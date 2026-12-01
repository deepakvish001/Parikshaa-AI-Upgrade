# Halves each reading on its own, then adds back the half unit that 2 odd readings lose together.
# No number here is ever bigger than the largest reading.
import sys

data = sys.stdin.read().split()
a, b = int(data[0]), int(data[1])
half_a, left_a = a // 2, a % 2
half_b, left_b = b // 2, b % 2
print(half_a + half_b + (left_a + left_b) // 2)
