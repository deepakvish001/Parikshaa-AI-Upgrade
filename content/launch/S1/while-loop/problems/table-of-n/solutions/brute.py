# Builds each product by repeated addition, the way a child says a table aloud:
# 7, then 7 + 7 = 14, then 14 + 7 = 21, ... No multiplication at all.
import sys

data = sys.stdin.read().split()
n = int(data[0])
value = 0
i = 1
while i <= 10:
    value = value + n
    print(str(n) + " x " + str(i) + " = " + str(value))
    i = i + 1
