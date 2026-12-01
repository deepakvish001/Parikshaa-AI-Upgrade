import sys

# Plainly correct: try every pair of students i < j and count those whose heights differ by exactly k.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
h = [int(x) for x in data[2:2 + n]]
count = 0
for i in range(n):
    for j in range(i + 1, n):
        if abs(h[i] - h[j]) == k:
            count += 1
print(count)
