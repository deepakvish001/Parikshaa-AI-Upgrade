import sys

data = sys.stdin.read().split()
n = int(data[0])
# no special case for 0: the loop never runs, so 0 is reported as having 0 digits
count = 0
while n > 0:
    n = n // 10
    count = count + 1
print(count)
