import sys

# Mistake: takes the width as len(bin(x)) - 2. That is right for x >= 1, but bin(0) is "0b0", so an ID of 0
# gets width 1 and top bit 0 instead of width 0 and -1.
data = sys.stdin.read().split()
q = int(data[0])
out = []
for k in range(1, q + 1):
    x = int(data[k])
    w = len(bin(x)) - 2
    out.append(f"{w - 1} {w}")
print("\n".join(out))
