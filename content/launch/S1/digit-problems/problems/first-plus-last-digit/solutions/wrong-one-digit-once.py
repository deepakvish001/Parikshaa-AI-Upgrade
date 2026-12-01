import sys

data = sys.stdin.read().split()
n = int(data[0])
if n < 10:
    print(n)                    # thinks a 1-digit number has its digit only once: 7 prints 7, not 14
else:
    last = n % 10
    while n >= 10:
        n = n // 10
    print(n + last)
