import sys
n = int(sys.stdin.read())
big = 0
small = 9
while n > 9:
    d = n % 10  # viz: digit
    big = max(big, d)
    small = min(small, d)
    n //= 10
print(big - small)
