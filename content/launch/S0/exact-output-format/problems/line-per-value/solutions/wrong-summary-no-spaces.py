import sys

data = sys.stdin.read().split()
f1, f2, f3 = data[0], data[1], data[2]
print(f1)
print(f2)
print(f3)
print(f1 + f2 + f3)   # the spaces between the words are missing on line 4
