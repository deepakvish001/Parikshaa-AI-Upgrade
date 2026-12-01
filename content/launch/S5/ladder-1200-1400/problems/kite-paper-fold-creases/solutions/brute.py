import sys

# Brute force: build the whole pattern by the rule and count with prefix sums.
# Only possible for small n (here n <= 20, about a million creases).
data = sys.stdin.read().split()
q = int(data[0])
qs = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(q)]
top = max(n for n, _ in qs)
pat = ["V"]
pats = {1: "V"}
cur = "V"
for k in range(2, top + 1):
    cur = cur + "V" + cur[::-1].translate(str.maketrans("VM", "MV"))
    pats[k] = cur
pref = {}
out = []
for n, p in qs:
    s = pats[n]
    if n not in pref:
        acc, run = [0], 0
        for ch in s:
            run += ch == "V"
            acc.append(run)
        pref[n] = acc
    out.append(f"{s[p - 1]} {pref[n][p]}")
print("\n".join(out))
