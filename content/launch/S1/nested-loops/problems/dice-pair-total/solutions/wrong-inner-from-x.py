import sys

data = sys.stdin.read().split()
a = int(data[0])
b = int(data[1])
s = int(data[2])
count = 0
for x in range(1, a + 1):
    for y in range(x, b + 1):      # starts at x: only pairs with x <= y are tried
        if x + y == s:
            count += 1
print(count)
