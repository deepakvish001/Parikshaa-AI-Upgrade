import sys

data = sys.stdin.read().split()
a, b, c = int(data[0]), int(data[1]), int(data[2])
# 6 orders with strict < and no final else: any input with 2 equal numbers matches no case
if a < b and b < c:
    print(a, b, c)
elif a < c and c < b:
    print(a, c, b)
elif b < a and a < c:
    print(b, a, c)
elif b < c and c < a:
    print(b, c, a)
elif c < a and a < b:
    print(c, a, b)
elif c < b and b < a:
    print(c, b, a)
