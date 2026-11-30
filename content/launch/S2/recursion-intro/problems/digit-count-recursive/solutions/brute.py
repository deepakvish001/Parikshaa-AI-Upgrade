import sys

# Brute force: turn the number into text and count its characters.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    out.append(str(len(str(int(data[1 + k])))))
print("\n".join(out))
