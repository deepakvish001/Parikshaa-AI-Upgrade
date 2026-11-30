import sys

# Plainly correct: compare position by position, and for every id of A walk all of B.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(t) for t in data[1:1 + n]]
b = [int(t) for t in data[1 + n:1 + 2 * n]]
same = 0
found = 0
for i in range(n):
    if a[i] == b[i]:
        same += 1
    for j in range(n):
        if a[i] == b[j]:
            found += 1
            break
print(same, found)
