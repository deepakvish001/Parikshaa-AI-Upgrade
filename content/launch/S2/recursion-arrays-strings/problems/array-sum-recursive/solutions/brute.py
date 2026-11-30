import sys

# Brute force: no recursion, just Python's built-in sum (big integers never overflow).
data = sys.stdin.read().split()
n = int(data[0])
print(sum(int(x) for x in data[1:1 + n]))
