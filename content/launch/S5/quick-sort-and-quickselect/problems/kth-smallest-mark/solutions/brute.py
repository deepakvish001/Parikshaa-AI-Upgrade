import sys

# Brute force: sort a copy once and read index k - 1 for every question.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
marks = [int(t) for t in data[2:2 + n]]
ks = [int(t) for t in data[2 + n:2 + n + q]]
s = sorted(marks)
print("\n".join(str(s[k - 1]) for k in ks))
