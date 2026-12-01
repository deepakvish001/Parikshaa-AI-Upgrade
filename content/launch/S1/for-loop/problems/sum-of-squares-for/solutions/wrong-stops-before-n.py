import sys

n = int(sys.stdin.read().split()[0])
total = 0
for i in range(1, n):                    # like i < n: the last layer n * n is never added
    total += i * i
print(total)
