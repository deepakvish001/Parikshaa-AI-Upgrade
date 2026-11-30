import sys

name = sys.stdin.read().split()[0]
# "fixed" the order, but joined both lines into one with a space
print("Good morning, " + name + " Your class starts at 9")
