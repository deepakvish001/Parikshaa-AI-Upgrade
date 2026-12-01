import sys

# Plainly correct: keep a list of shelves; put each word on the first shelf whose first card is an anagram
# of it (checked by counting letters), or open a new shelf. Then sort as the statement says.
data = sys.stdin.read().split()
n = int(data[0])
shelves = []


def counts(w):
    c = [0] * 26
    for ch in w:
        c[ord(ch) - 97] += 1
    return c


for w in data[1:1 + n]:
    cw = counts(w)
    for s in shelves:
        if counts(s[0]) == cw:
            s.append(w)
            break
    else:
        shelves.append([w])
groups = sorted(sorted(s) for s in shelves)
print(len(groups))
for g in groups:
    print(" ".join(g))
