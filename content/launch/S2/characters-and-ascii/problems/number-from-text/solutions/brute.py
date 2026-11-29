import sys

# Brute force: strip the leading zeros by hand, then add up digit * place value from the right.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for s in data[1:1 + t]:
    i = 0
    while i < len(s) - 1 and s[i] == "0":
        i += 1
    core = s[i:]
    n = 0
    place = 1
    for c in reversed(core):
        n += "0123456789".index(c) * place
        place *= 10
    out.append(f"{n} {n + 1}")
print("\n".join(out))
