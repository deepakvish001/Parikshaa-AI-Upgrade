import sys

data = sys.stdin.read().split()
n = int(data[0])
pos, neg, zero = 0, 0, 0
for i in range(1, n + 1):
    x = int(data[i])
    if x > 0:
        pos += 1
    elif x < 0:
        neg += 1
    else:
        zero += 1
print(neg, pos, zero)   # the order is swapped: negative first, then positive
