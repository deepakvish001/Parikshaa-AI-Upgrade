import sys

# Plainly correct: for every start, count the white planks of that window from scratch.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
s = data[2]
print(min(s[i:i + k].count("W") for i in range(n - k + 1)))
