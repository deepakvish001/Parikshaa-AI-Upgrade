import sys

# Brute force: walk the date character by character, and start a new piece at every '-'.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    pieces = [""]
    for ch in data[1 + k]:
        if ch == "-":
            pieces.append("")
        else:
            pieces[-1] += ch
    day, month, year = pieces
    out.append(year + "/" + month + "/" + day)
print("\n".join(out))
