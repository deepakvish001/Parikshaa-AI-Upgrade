import sys

data = sys.stdin.read().split()
a, b, c, d = int(data[0]), int(data[1]), int(data[2]), int(data[3])
x = a / b          # a double: about 16 digits, so tiny gaps near 10^9 are lost
y = c / d
if x > y:
    print("FIRST")
else:
    if y > x:
        print("SECOND")
    else:
        print("EQUAL")
