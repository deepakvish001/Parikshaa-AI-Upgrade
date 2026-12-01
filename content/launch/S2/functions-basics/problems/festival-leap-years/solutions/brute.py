import sys

# Brute force: an if-else ladder that asks the most special question first.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(1, t + 1):
    y = int(data[k])
    if y % 400 == 0:
        out.append("YES")
    elif y % 100 == 0:
        out.append("NO")
    elif y % 4 == 0:
        out.append("YES")
    else:
        out.append("NO")
print("\n".join(out))
