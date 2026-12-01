import sys

# Bug: builds the key by gluing the offsets as numbers with no separator. The offsets 1, 12 and
# 11, 2 both become "112", and so do 1, 1, 2 (a word of another length), so different families merge.
data = sys.stdin.buffer.read().split()
n = int(data[0])
groups = {}
for t in data[1:1 + n]:
    w = t.decode()
    key = "".join(str((ord(c) - ord(w[0])) % 26) for c in w[1:])
    groups[key] = groups.get(key, 0) + 1
print(len(groups), max(groups.values()))
