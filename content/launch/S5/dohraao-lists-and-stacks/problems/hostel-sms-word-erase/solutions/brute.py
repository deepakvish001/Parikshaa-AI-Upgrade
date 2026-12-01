import sys

# Brute force: keep the message as a Python string and rebuild it on every key.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for i in range(t):
    s = ""
    for ch in data[1 + i]:
        if ch == "<":
            s = s[:-1]
        elif ch == "^":
            s = s.rstrip("_")
            cut = s.rfind("_")
            s = s[:cut + 1]
        else:
            s = s + ch
    out.append(s if s else "EMPTY")
print("\n".join(out))
