import sys

# Brute force: count up from n + 1 and stop at the first number with the same sorted
# digits; if we reach the next power of ten, there is none: -1.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    n = int(data[1 + q])
    key = sorted(str(n))
    limit = 10 ** len(str(n))
    m = n + 1
    while m < limit and sorted(str(m)) != key:
        m += 1
    out.append(str(m) if m < limit else "-1")
print("\n".join(out))
