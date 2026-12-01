import sys

# Mistake: the key is the SET of letters, sorted. It forgets how many times each letter appears,
# so "aab" and "abb" (and even "ab") get the same key "ab".
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
seen = {}
for w in data[2:2 + n]:
    key = "".join(sorted(set(w)))
    seen[key] = seen.get(key, 0) + 1
out = []
for c in data[2 + n:2 + n + q]:
    out.append(seen.get("".join(sorted(set(c))), 0))
print("\n".join(map(str, out)))
