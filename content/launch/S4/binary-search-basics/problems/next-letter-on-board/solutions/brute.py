import sys

# Plainly correct: for each query, walk the racks from the first and stop at the first label
# that comes after the query letter. If none does, wrap round to the first rack.
data = sys.stdin.read().split()
s, t = data[2], data[3]
out = []
for c in t:
    got = s[0]
    for x in s:
        if x > c:
            got = x
            break
    out.append(got)
print("".join(out))
