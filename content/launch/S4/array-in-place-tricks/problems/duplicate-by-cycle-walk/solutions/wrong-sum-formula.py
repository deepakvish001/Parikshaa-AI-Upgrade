import sys

# Bug: assumes the repeated value appears exactly twice and every other number 1..n appears once,
# so it prints sum(a) - n(n + 1)/2. When the value appears 3 or more times, some numbers are
# missing and the difference is not the repeated value.
data = sys.stdin.buffer.read().split()
n = int(data[0])
total = sum(int(x) for x in data[1:n + 2])
print(total - n * (n + 1) // 2)
