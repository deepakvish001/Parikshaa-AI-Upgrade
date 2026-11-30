import sys

# Independent check: Python's built-in three-argument pow does b^e mod m (with a loop inside),
# and the depth of the halving recursion is the number of binary digits of e, plus the e = 0 frame.
MOD = 998244353
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    b = int(data[1 + 2 * k])
    e = int(data[2 + 2 * k])
    out.append(f"{pow(b, e, MOD)} {e.bit_length() + 1}")
print("\n".join(out))
