import sys

# Brute force: compare the two words character by character by their codes, with no built-in compare.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    a, b = data[1 + 2 * k], data[2 + 2 * k]
    if len(a) != len(b):
        out.append(a if len(a) > len(b) else b)
        continue
    pick = a
    for i in range(len(a)):
        if ord(a[i]) != ord(b[i]):
            pick = a if ord(a[i]) < ord(b[i]) else b
            break
    out.append(pick)
print("\n".join(out))
