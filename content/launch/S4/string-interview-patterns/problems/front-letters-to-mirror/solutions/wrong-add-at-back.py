import sys

# Bug: mirrors the wrong end. It keeps the longest mirror SUFFIX and adds letters at the back,
# so the count and the name are wrong whenever the best suffix and the best prefix differ.
data = sys.stdin.read().split()
n, s = int(data[0]), data[1]
q = 1
for L in range(n, 0, -1):
    tail = s[n - L:]
    if tail == tail[::-1]:
        q = L
        break
back = s[:n - q][::-1]
print(n - q)
print(s + back)
