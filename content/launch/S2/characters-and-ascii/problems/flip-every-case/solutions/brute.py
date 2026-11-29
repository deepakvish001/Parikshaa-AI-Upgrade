import sys

# Brute force: look each character up in the two written-out alphabets.
SMALL = "abcdefghijklmnopqrstuvwxyz"
CAPS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
s = sys.stdin.readline().rstrip("\n")
res = []
for c in s:
    if c in SMALL:
        res.append(CAPS[SMALL.index(c)])
    elif c in CAPS:
        res.append(SMALL[CAPS.index(c)])
    else:
        res.append(c)
print("".join(res))
