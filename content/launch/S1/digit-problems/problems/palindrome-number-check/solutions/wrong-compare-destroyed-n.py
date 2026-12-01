import sys

data = sys.stdin.read().split()
n = int(data[0])
rev = 0
while n > 0:
    rev = rev * 10 + n % 10
    n = n // 10
# wrong: no copy was kept, and after the loop n is 0, so this compares rev with 0
if rev == n:
    print("YES")
else:
    print("NO")
