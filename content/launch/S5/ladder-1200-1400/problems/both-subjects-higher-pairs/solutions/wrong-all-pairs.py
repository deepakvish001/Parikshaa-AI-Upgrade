import sys

# Slow: checks every pair of students. Correct, but 70000 students make about 2.4 billion pairs.
data = sys.stdin.buffer.read().split()
n = int(data[0])
m = [int(data[1 + 2 * i]) for i in range(n)]
s = [int(data[2 + 2 * i]) for i in range(n)]
total = 0
for i in range(n):
    mi, si = m[i], s[i]
    for j in range(n):
        if mi < m[j] and si < s[j]:
            total += 1
print(total)
