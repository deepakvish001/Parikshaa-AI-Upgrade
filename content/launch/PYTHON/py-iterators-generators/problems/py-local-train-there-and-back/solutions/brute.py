import sys

t = sys.stdin.read().split()
n, q = int(t[0]), int(t[1])
s = t[2:2 + n]
journey = s + s[::-1][1:]
pos = {"1": 0, "2": 0}
print("yes")
for c in t[2 + n:]:
    p = pos[c]
    if p < len(journey):
        print(journey[p])
        pos[c] = p + 1
    else:
        print("end")
