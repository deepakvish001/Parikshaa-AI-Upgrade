# Literal way: write each number as text without its sign, and compare the last characters.
import sys

data = sys.stdin.read().split()
a, b = int(data[0]), int(data[1])
ta = str(abs(a))
tb = str(abs(b))
if ta[-1] == tb[-1]:
    print("SAME")
else:
    print("DIFFERENT")
