import sys

data = sys.stdin.read().split()
n = int(data[0])
d = int(data[1])
count = 0
if n == 0 and d == 0:
    count = 1
while n > 0:
    n = n // 10                 # wrong order: drops the last digit before looking at it
    if n % 10 == d:             # so it checks the digits of n / 10, and a 0 at the very end
        count = count + 1
print(count)
