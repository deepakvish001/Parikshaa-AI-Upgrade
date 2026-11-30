import sys

# Brute force: compute the exact n! with Python's big integers, then take % once.
# Fine in Python; in C++ or Java the exact value would overflow.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    n = int(data[1 + k])
    f = 1
    for i in range(2, n + 1):
        f *= i
    out.append(str(f % 1000000007))
print("\n".join(out))
