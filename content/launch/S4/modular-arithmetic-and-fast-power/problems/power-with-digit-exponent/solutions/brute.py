import sys

# Plainly correct: turn the exponent into an exact Python integer and let the built-in
# 3-argument pow do the rest. Python's pow(0, 0, M) is 1, as the statement wants.
sys.set_int_max_str_digits(0)
data = sys.stdin.read().split()
q = int(data[0])
M = 1000000007
lines = []
for i in range(q):
    a, b = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    lines.append(str(pow(a, b, M)))
print("\n".join(lines))
