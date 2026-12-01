import sys

# Bug: walks every move one by one. O(n) per question: 10^18 steps for the largest n.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    n = int(data[1 + q])
    pos = 0
    sign = 1
    for i in range(1, n + 1):
        pos += sign * i
        sign = -sign
    out.append(str(pos))
print("\n".join(out))
