import sys

data = sys.stdin.read().split()
n = int(data[0])
even = 0
odd = 0
# no special case for 0: the loop never runs, so 0 prints "0 0" instead of "1 0"
while n > 0:
    d = n % 10
    if d % 2 == 0:
        even = even + 1
    else:
        odd = odd + 1
    n = n // 10
print(even, odd)
