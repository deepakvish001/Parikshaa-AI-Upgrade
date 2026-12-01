import sys

# Brute force: keep the old list, build a new one, and count the boxes where old and new differ.
data = sys.stdin.read().split()
n = int(data[0])
old = [int(x) for x in data[1:1 + n]]
new = []
for m in old:
    if m < 40:
        new.append(m + 5)
    else:
        new.append(m)
changed = 0
for k in range(n):
    if new[k] != old[k]:
        changed += 1
print(" ".join(map(str, new)))
print(changed)
