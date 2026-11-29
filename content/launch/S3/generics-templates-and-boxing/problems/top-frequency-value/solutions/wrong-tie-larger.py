import sys

# Bug: >= instead of > moves the best to every later run with the same count, so a tie picks the larger value.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = sorted(int(data[1 + i]) for i in range(n))
best, best_count = a[0], 0
i = 0
while i < n:
    j = i
    while j < n and a[j] == a[i]:
        j += 1
    if j - i >= best_count:
        best, best_count = a[i], j - i
    i = j
print(best, best_count)
