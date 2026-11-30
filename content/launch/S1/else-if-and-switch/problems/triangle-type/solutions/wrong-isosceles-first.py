import sys

data = sys.stdin.read().split()
a, b, c = int(data[0]), int(data[1]), int(data[2])
valid = a + b > c and a + c > b and b + c > a
if not valid:
    print("INVALID")
elif a == b or b == c or a == c:     # asked before EQUILATERAL: 3 equal sides also have 2 equal sides
    print("ISOSCELES")
elif a == b and b == c:              # never reached
    print("EQUILATERAL")
else:
    print("SCALENE")
