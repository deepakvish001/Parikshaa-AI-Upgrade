import sys

# Brute force: keep names and marks in two separate lists and collect every passing name, then print.
data = sys.stdin.read().split()
n, p = int(data[0]), int(data[1])
names = [data[2 + 2 * k] for k in range(n)]
marks = [int(data[3 + 2 * k]) for k in range(n)]
passed = [names[k] for k in range(n) if marks[k] >= p]
for s in passed:
    print(s)
if not passed:
    print("NONE")
print(len(passed))
