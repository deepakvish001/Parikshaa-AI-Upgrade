import sys

# Wrong: uses the shortcut 1 + (sum - 1) % 9 for every ticket, which gives 9 for the ticket 0, whose digital root is 0.
data = sys.stdin.buffer.read().decode().split()
t = int(data[0])
out = []
for k in range(t):
    total = 0
    for ch in data[1 + k]:
        total += ord(ch) - 48
    out.append(str(1 + (total - 1) % 9))
print("\n".join(out))
