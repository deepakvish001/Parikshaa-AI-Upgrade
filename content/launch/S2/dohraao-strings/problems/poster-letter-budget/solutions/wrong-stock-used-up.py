import sys

# Wrong: takes the stickers of each poster out of the stock and never puts them back, so later
# posters see a smaller stock. Every poster must be checked against the full stock.
lines = sys.stdin.read().split("\n")
have = [0] * 26
for c in lines[0].strip():
    have[ord(c) - 97] += 1
t = int(lines[1])
out = []
for k in range(t):
    need = [0] * 26
    for c in lines[2 + k]:
        if c != " ":
            need[ord(c) - 97] += 1
    extra = 0
    for i in range(26):
        if need[i] > have[i]:
            extra += need[i] - have[i]
            have[i] = 0
        else:
            have[i] -= need[i]
    out.append("YES" if extra == 0 else "NO " + str(extra))
print("\n".join(out))
