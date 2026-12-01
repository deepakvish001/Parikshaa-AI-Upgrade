import sys

data = sys.stdin.read().split()
m = int(data[0])
# plain ifs, not a ladder: for 95 every check from A down to D is true, so 4 lines are printed
if m >= 90:
    print("A")
if m >= 75:
    print("B")
if m >= 60:
    print("C")
if m >= 33:
    print("D")
if m < 33:
    print("F")
