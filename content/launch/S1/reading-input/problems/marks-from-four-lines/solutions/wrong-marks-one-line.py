import sys

name = sys.stdin.readline().rstrip("\r\n")
m1, m2, m3 = map(int, sys.stdin.readline().split())   # but line 2 has only 1 mark
print(name + ": total " + str(m1 + m2 + m3))
