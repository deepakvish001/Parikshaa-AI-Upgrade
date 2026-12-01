import sys

# Bug: decides whether to press by looking at the ORIGINAL row, forgetting that earlier presses
# have already toggled this diya.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
s = data[2]
presses = 0
ok = True
for i in range(n):
    if s[i] == "0":
        if i + k > n:
            ok = False
            break
        presses += 1
print(presses if ok else -1)
