import sys

data = sys.stdin.read().split()
n = int(data[0])
# builds the new number like a reverse: the digit taken first (the last one) ends up in front
result = 0
while n > 0:
    d = n % 10
    if d != 0:
        result = result * 10 + d
    n = n // 10
print(result)
