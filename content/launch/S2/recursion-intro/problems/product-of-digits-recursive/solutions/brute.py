import sys

# Brute force: go over the characters of the number and multiply the digits.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    p = 1
    for ch in str(int(data[1 + k])):
        p *= int(ch)
    out.append(str(p))
print("\n".join(out))
