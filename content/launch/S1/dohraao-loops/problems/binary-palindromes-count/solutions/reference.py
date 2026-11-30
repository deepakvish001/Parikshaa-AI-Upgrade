import sys

data = sys.stdin.read().split()
n = int(data[0])                          # viz: read
count = 0
for x in range(1, n + 1):
    m = x                                 # a copy: the bit loop destroys it
    rev = 0
    while m > 0:
        rev = rev * 2 + m % 2             # move the last bit of m to the end of rev
        m //= 2
    if rev == x:                          # viz: reversed
        count += 1                        # viz: count
print(count)                              # viz: answer
