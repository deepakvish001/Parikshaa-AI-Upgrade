import sys

data = sys.stdin.read().split()
a, b = int(data[0]), int(data[1])
print(int(a / b))     # int() cuts toward zero, like C++: int(-3.5) is -3, not -4
