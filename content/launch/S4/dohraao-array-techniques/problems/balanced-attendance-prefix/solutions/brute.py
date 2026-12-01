import sys

# Plainly correct: for every length d from 1 to n, count the P and the A in the first d days again.
data = sys.stdin.read().split()
n, s = int(data[0]), data[1]
count = 0
for d in range(1, n + 1):
    if s[:d].count("P") == s[:d].count("A"):
        count += 1
print(count)
