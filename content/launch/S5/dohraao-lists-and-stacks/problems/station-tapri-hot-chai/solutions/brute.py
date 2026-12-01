import sys

# Brute force: keep every glass on the tray in a list, and for each customer look at all of them:
# drop the cold ones and sell the oldest hot one.
data = sys.stdin.read().split()
n, h = int(data[0]), int(data[1])
tray = []
out = []
pos = 2
for _ in range(n):
    kind, t = data[pos], int(data[pos + 1])
    pos += 2
    if kind == "G":
        tray.append(t)
    else:
        tray = [g for g in tray if t - g <= h]
        if tray:
            best = min(range(len(tray)), key=lambda i: (tray[i], i))
            out.append(str(tray.pop(best)))
        else:
            out.append("-1")
print("\n".join(out))
