import sys

# Brute force: for each student, look at everyone to the right. O(n^2), fine for small tests only.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
cnt = [sum(1 for j in range(i + 1, n) if a[j] < a[i]) for i in range(n)]
print(" ".join(map(str, cnt)))
