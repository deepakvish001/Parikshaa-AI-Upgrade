import sys

# Bug: takes 1 MB as 10^6 bytes, so the limit becomes 256000000 instead of 268435456.
data = sys.stdin.read().split()
t = int(data[0])
sizes = {"char": 1, "int": 4, "long": 8, "double": 8}
lines = []
for q in range(t):
    need = int(data[1 + 3 * q]) * int(data[2 + 3 * q]) * sizes[data[3 + 3 * q]]
    lines.append(f"{need} {'FITS' if need <= 256 * 10 ** 6 else 'TOO-BIG'}")
print("\n".join(lines))
