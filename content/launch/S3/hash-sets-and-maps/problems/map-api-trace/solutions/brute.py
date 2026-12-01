import sys

# Plainly correct: the map is a list of [key, value] pairs, searched from the start every time.
data = sys.stdin.read().split()
q = int(data[0])
p = 1
pairs = []
out = []


def where(k):
    for i, pr in enumerate(pairs):
        if pr[0] == k:
            return i
    return -1


for _ in range(q):
    op = data[p]
    if op == "size":
        p += 1
        out.append(str(len(pairs)))
        continue
    k = data[p + 1]
    p += 2
    i = where(k)
    if op == "set":
        v = int(data[p])
        p += 1
        if i < 0:
            pairs.append([k, v])
        else:
            pairs[i][1] = v
    elif op == "get":
        out.append("MISSING" if i < 0 else str(pairs[i][1]))
    elif op == "del":
        if i < 0:
            out.append("MISSING")
        else:
            pairs.pop(i)
            out.append("OK")
    else:
        if i < 0:
            pairs.append([k, 0])
            i = len(pairs) - 1
        pairs[i][1] += 1
        out.append(str(pairs[i][1]))
print("\n".join(out))
