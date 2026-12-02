import sys

# Plainly correct: write x in binary by dividing by 2 again and again. The remainders are the
# bits from bit 0 upwards, so digits[i] is bit i. Bits above the top 1 are 0.
data = sys.stdin.read().split()
x, q = int(data[0]), int(data[1])
digits = []
v = x
while v > 0:
    digits.append(v % 2)
    v //= 2
out = []
for t in range(q):
    i = int(data[2 + t])
    bit = digits[i] if i < len(digits) else 0
    out.append("ON" if bit == 1 else "OFF")
print("\n".join(out))
