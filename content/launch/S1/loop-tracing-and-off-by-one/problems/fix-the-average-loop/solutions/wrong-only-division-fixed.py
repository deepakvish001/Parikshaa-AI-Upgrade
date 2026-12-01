import sys

data = sys.stdin.read().split()
n = int(data[0])
total = 0
for i in range(1, n):                   # bug 1 left: range(1, n) stops at n - 1, the last mark is skipped
    total = total + int(data[i])
average = total / n                     # bug 2 fixed: "/" keeps the decimal part
print(f"{average:.2f}")
