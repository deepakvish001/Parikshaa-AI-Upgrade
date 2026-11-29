import sys

# Brute force: keep the stack with the top at the FRONT of the list (index 0).
# insert(0, x) and pop(0) shift every plate, but the answers are the same.
lines = sys.stdin.read().split("\n")
q = int(lines[0])
s = []
out = []
for k in range(1, q + 1):
    parts = lines[k].split()
    if parts[0] == "push":
        s.insert(0, parts[1])
    elif parts[0] == "pop":
        out.append(s.pop(0) if s else "EMPTY")
    elif parts[0] == "top":
        out.append(s[0] if s else "EMPTY")
    else:
        out.append(str(len(s)))
print("\n".join(out))
