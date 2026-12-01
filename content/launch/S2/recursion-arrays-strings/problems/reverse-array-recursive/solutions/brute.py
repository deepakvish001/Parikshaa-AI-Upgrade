import sys

# Brute force: build a new reversed list with slicing. Correct, but it makes a copy and uses no recursion.
data = sys.stdin.read().split()
n = int(data[0])
a = data[1:1 + n]
print(" ".join(a[::-1]))
