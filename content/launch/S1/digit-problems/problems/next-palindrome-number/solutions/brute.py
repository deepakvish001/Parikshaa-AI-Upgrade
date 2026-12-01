# A different way: try the numbers after n as text, and stop at the first one that equals its mirror image.
import sys

n = int(sys.stdin.read().split()[0])
m = n + 1
while str(m) != str(m)[::-1]:
    m += 1
print(m)
