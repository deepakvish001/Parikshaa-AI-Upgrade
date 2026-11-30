# Checks each number against both others: a number is the largest if it is at least as big as the other 2.
import sys

data = sys.stdin.read().split()
a, b, c = int(data[0]), int(data[1]), int(data[2])
if a >= b and a >= c:
    print(a)
elif b >= a and b >= c:
    print(b)
else:
    print(c)
