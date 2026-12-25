import sys


data = list(map(int, sys.stdin.read().split()))
a = data[1:]
count = 0
for i in range(len(a)):
    total = 0
    for j in range(i, len(a)):
        total += a[j]
        if total < 0:
            count += 1
print(count)
