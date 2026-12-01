import sys

data = sys.stdin.read().split()
n = int(data[0])
d = int(data[1])
# no special case for n = 0: the loop never runs, so "0 0" gives 0 instead of 1
count = 0
while n > 0:
    if n % 10 == d:
        count = count + 1
    n = n // 10
print(count)
