# A different way: divide by 16 again and again and put each remainder IN FRONT of the text built so far.
import sys

HEX = "0123456789ABCDEF"
data = sys.stdin.read().split()
n = int(data[0])
s = ""
while n > 0:
    s = HEX[n % 16] + s
    n = n // 16
if s == "":
    s = "0"
print(s)
