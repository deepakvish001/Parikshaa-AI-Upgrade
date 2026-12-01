import sys

# Brute force: for every p that divides n, build the first block written n / p times
# and compare the new string with s.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    s = data[1 + k]
    n = len(s)
    for p in range(1, n + 1):
        if n % p == 0 and s[:p] * (n // p) == s:
            out.append(str(p))
            break
print("\n".join(out))
