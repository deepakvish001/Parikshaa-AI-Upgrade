import sys

# Brute force: ride the bus one stop at a time from a, going round after z, until we reach b.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    a, b = data[1 + 2 * k], data[2 + 2 * k]
    stop = a
    steps = 0
    while stop != b:
        stop = "a" if stop == "z" else chr(ord(stop) + 1)
        steps += 1
    out.append(str(steps))
print("\n".join(out))
