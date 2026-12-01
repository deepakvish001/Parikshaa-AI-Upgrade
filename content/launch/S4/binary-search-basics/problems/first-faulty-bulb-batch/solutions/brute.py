import sys

# Brute force: check the batches from the first one and stop at the first B.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    n = int(data[1 + 2 * k])
    s = data[2 + 2 * k]
    ans = -1
    for i in range(n):
        if s[i] == "B":
            ans = i + 1
            break
    out.append(str(ans))
print("\n".join(out))
