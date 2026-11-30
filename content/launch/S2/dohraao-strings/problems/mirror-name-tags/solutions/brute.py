import sys

# Brute force: build the reversed word and compare; look every letter up in the mirror list.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for w in data[1:t + 1]:
    rev = ""
    for c in w:
        rev = c + rev
    if rev != w:
        out.append("NO")
    elif all(c in "AHIMOTUVWXY" for c in w):
        out.append("MIRROR")
    else:
        out.append("PALINDROME")
print("\n".join(out))
