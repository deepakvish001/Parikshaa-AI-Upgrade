import sys

# Brute force: build every rotation as a new list with slicing and compare whole lists.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = data[pos + 1:pos + 1 + n]
    b = data[pos + 1 + n:pos + 1 + 2 * n]
    pos += 1 + 2 * n
    answer = "NO"
    for k in range(n):
        if a[k:] + a[:k] == b:
            answer = "YES " + str(k)
            break
    out.append(answer)
print("\n".join(out))
