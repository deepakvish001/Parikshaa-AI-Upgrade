import sys

# Plainly correct: the numbers 1..n+1 add up to (n + 1)(n + 2) / 2. Take away the n numbers in
# the list, and what is left is the missing one. Python integers never overflow.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
print((n + 1) * (n + 2) // 2 - sum(a))
