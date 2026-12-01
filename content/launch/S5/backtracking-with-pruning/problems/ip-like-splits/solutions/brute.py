import sys

# Brute force: three loops over the lengths of the first three numbers (1..3 each, shortest first);
# the fourth number is the rest. Check every number at the end.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    s = data[1 + q]
    n = len(s)
    found = []
    for a in range(1, 4):
        for b in range(1, 4):
            for c in range(1, 4):
                d = n - a - b - c
                if not 1 <= d <= 3:
                    continue
                pieces = [s[:a], s[a:a + b], s[a + b:a + b + c], s[a + b + c:]]
                if all(not (len(p) > 1 and p[0] == "0") and int(p) <= 255 for p in pieces):
                    found.append(".".join(pieces))
    out.extend(found)
    out.append(str(len(found)))
print("\n".join(out))
