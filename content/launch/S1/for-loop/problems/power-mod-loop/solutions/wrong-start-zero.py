import sys

MOD = 1000000007
data = sys.stdin.read().split()
a, b = int(data[0]), int(data[1])
result = 0                     # a product must start at 1; 0 times anything stays 0
for i in range(1, b + 1):
    result = result * a % MOD
print(result)
