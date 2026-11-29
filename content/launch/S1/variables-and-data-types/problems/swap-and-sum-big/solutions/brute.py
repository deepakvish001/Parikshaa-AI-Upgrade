# Never swaps a box: prints the 2 input strings in the other order, then adds them
# digit by digit like column addition in a notebook, with a carry.
import sys

data = sys.stdin.read().split()
x, y = data[0], data[1]
print(y + " " + x)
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
print("".join(reversed(digits)))
