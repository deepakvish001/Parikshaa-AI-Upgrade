import sys

# Brute force: while two neighbours share a colour, delete the second of the first such pair.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(1, t + 1):
    s = data[k]
    removed = 0
    changed = True
    while changed:
        changed = False
        for i in range(len(s) - 1):
            if s[i] == s[i + 1]:
                s = s[:i + 1] + s[i + 2:]
                removed += 1
                changed = True
                break
    out.append(f"{removed} {s}")
print("\n".join(out))
