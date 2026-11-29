import sys

sys.setrecursionlimit(20000)


# Wrong: adds the last bit BEFORE the call. The bits come out from right to left,
# so the binary form is printed backwards (6 = 110 comes out as 011).
def to_binary(n, bits):
    bits.append(str(n % 2))
    if n >= 2:
        to_binary(n // 2, bits)


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    bits = []
    to_binary(int(data[1 + k]), bits)
    out.append("".join(bits))
print("\n".join(out))
