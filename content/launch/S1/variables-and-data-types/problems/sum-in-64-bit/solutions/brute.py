# Adds the 2 numbers digit by digit, like column addition in a notebook, with a carry.
import sys

data = sys.stdin.read().split()
x, y = data[0], data[1]
width = max(len(x), len(y))
x, y = x.rjust(width, "0"), y.rjust(width, "0")
digits = []
carry = 0
for i in range(width - 1, -1, -1):
    s = int(x[i]) + int(y[i]) + carry
    digits.append(str(s % 10))
    carry = s // 10
if carry:
    digits.append(str(carry))
print("Total: " + "".join(reversed(digits)))
