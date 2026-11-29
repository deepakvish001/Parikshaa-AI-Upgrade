import sys

data = sys.stdin.read().split()
n = int(data[0])
k = int(data[1])
total = 0
for i in range(1, n + 1):
    for j in range(i + 1, n + 1):
        print(i, "vs", j)
        total += 1
print(total)
for i in range(1, n + 1):
    for j in range(i + 1, n + 1):
        if i == k or j == k:
            continue
        print(i, "vs", j)
print(total)                                 # the old total: the skipped matches are still in it
