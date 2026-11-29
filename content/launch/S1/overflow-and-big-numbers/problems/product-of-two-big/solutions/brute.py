# School long multiplication on digit strings: multiply digit by digit and add the shifted rows.
import sys

data = sys.stdin.read().split()
x, y = data[0], data[1]
cells = [0] * (len(x) + len(y))
for i in range(len(x) - 1, -1, -1):
    for j in range(len(y) - 1, -1, -1):
        pos = (len(x) - 1 - i) + (len(y) - 1 - j)
        cells[pos] += int(x[i]) * int(y[j])
carry = 0
for k in range(len(cells)):
    total = cells[k] + carry
    cells[k] = total % 10
    carry = total // 10
while carry:
    cells.append(carry % 10)
    carry //= 10
digits = "".join(str(c) for c in reversed(cells)).lstrip("0")
print(digits if digits else "0")
