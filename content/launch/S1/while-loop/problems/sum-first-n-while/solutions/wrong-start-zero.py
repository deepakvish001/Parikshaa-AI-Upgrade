import sys

data = sys.stdin.read().split()
n = int(data[0])
# starts at 0 and stops with i < n: it adds 0 + 1 + ... + (n - 1), so n itself is never added
total = 0
i = 0
while i < n:
    total = total + i
    i = i + 1
print(total)
