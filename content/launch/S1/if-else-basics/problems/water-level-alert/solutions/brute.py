# Two separate ifs, one for each side, and the gap taken with abs.
import sys

data = sys.stdin.read().split()
L, D = int(data[0]), int(data[1])
if L > D:
    print("ALERT")
if L <= D:
    print("SAFE")
print(abs(L - D))
