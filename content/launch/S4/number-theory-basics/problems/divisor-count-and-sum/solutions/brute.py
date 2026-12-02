import sys

# Plainly correct: for every x, try every d from 1 to x and keep the ones that divide x.
data = sys.stdin.read().split()
q = int(data[0])
out = []
for t in data[1:1 + q]:
    x = int(t)
    c = 0
    s = 0
    for d in range(1, x + 1):
        if x % d == 0:
            c += 1
            s += d
    out.append(f"{c} {s}")
print("\n".join(out))
