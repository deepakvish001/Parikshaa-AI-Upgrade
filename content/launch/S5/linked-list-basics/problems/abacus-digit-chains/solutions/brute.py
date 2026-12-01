import sys

# Brute force: turn both digit lists into Python big integers, add them, and turn the sum back.
# (Python 3.11+ refuses int <-> str conversions above 4300 digits unless the limit is lifted,
# and those conversions are slow for huge numbers; this brute force only runs on small tests.)
if hasattr(sys, "set_int_max_str_digits"):
    sys.set_int_max_str_digits(0)
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    la, lb = int(data[pos]), int(data[pos + 1])
    pos += 2
    a = int("".join(reversed(data[pos:pos + la])))
    pos += la
    b = int("".join(reversed(data[pos:pos + lb])))
    pos += lb
    out.append(" ".join(reversed(str(a + b))))
print("\n".join(out))
