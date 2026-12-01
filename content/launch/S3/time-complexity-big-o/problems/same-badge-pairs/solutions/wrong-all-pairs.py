import sys

# Bug: correct answers, but it compares every pair. For n = 2 * 10^5 that is about 2 * 10^10 comparisons.
data = sys.stdin.buffer.read().split()
n = int(data[0])
b = data[1:1 + n]
count = 0
for i in range(n):
    bi = b[i]
    for j in range(i + 1, n):
        if bi == b[j]:
            count += 1
print(count)
