import sys
n = int(sys.stdin.read())
big = 0
small = 0
while n > 0:
    d = n % 10  # viz: digit
    big = max(big, d)
    small = min(small, d)
    n //= 10
print(big - small)
