import sys

data = sys.stdin.read().split()
n = int(data[0])
prod = 0                        # wrong: copied the "sum starts at 0" habit; 0 times anything stays 0
while n > 0:
    d = n % 10
    prod = prod * d
    n = n // 10
print(prod)
