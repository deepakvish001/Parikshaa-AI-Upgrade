import sys

# Brute force: a count array (O(n) extra memory). The roll number seen twice is the answer.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    pos += 1
    a = [int(x) for x in data[pos:pos + n + 1]]
    pos += n + 1
    seen = [False] * (n + 1)
    for x in a:
        if seen[x]:
            out.append(str(x))
            break
        seen[x] = True
print("\n".join(out))
