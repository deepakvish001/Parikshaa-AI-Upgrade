import sys

data = sys.stdin.read().split()
n = int(data[0])
k = int(data[1])
count = 0
for i in range(1, n + 1):
    for j in range(1, n + 1):      # j from 1: (2, 4) and (4, 2) both counted, and (3, 3) too
        if (i + j) % k == 0:
            count += 1
print(count)
