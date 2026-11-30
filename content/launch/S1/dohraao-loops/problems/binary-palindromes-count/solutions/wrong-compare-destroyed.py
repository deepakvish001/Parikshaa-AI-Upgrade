import sys

n = int(sys.stdin.read().split()[0])
count = 0
for x in range(1, n + 1):
    m = x
    rev = 0
    while m > 0:
        rev = rev * 2 + m % 2
        m //= 2
    if rev == m:              # compares with the copy, which the loop has already made 0
        count += 1
print(count)
