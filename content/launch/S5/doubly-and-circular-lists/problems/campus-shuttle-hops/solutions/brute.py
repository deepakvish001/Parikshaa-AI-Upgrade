import sys

# Brute force: for every ride, walk (s * t) % n links from the start stop. Correct, but
# each ride can cost up to n steps, so it is O(q * n).
data = sys.stdin.read().split()
n = int(data[0])
code = [0] + [int(x) for x in data[1:1 + n]]
nxt = [0] + [int(x) for x in data[1 + n:1 + 2 * n]]
q = int(data[1 + 2 * n])
pos = 2 + 2 * n
out = []
for _ in range(q):
    a, s, t = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    p = a
    for _ in range((s * t) % n):
        p = nxt[p]
    out.append(str(code[p]))
print("\n".join(out))
