import sys

# Brute force: for each token, look through the answer so far; add it only if it is not there yet.
data = sys.stdin.read().split()
n = int(data[0])
firsts = []
for t in data[1:1 + n]:
    x = int(t)
    found = False
    for y in firsts:
        if y == x:
            found = True
            break
    if not found:
        firsts.append(x)
print(len(firsts))
print(" ".join(map(str, firsts)))
