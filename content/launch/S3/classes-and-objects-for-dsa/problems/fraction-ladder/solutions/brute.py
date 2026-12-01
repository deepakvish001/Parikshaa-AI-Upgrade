import sys

# Plainly correct: the place of a tanker is the number of tankers that must come before it.
# Compare every pair exactly with cross products (Python integers never overflow). O(n^2).
data = sys.stdin.read().split()
n = int(data[0])
a = [int(data[1 + 2 * k]) for k in range(n)]
b = [int(data[2 + 2 * k]) for k in range(n)]
place = [0] * n
for i in range(n):
    count = 0
    for j in range(n):
        if j == i:
            continue
        if a[j] * b[i] < a[i] * b[j] or (a[j] * b[i] == a[i] * b[j] and j < i):
            count += 1
    place[count] = i + 1
print(" ".join(map(str, place)))
