import sys

n = int(sys.stdin.read().split()[0])
ans = 0   # a product must start at 1: 0 times anything stays 0
i = 1
while i <= n:
    ans = ans * i % 1000000007
    i += 1
print(ans)
