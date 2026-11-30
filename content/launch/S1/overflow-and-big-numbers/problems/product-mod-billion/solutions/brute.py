# Builds a * b by doubling and adding, and keeps every step below 2 * m,
# so no middle value is ever bigger than about 2 * 10^9.
import sys

data = sys.stdin.read().split()
a, b, m = int(data[0]), int(data[1]), int(data[2])
result = 0
x = a % m
y = b
while y > 0:
    if y % 2 == 1:
        result = (result + x) % m
    x = (x + x) % m
    y //= 2
print(result % m)
