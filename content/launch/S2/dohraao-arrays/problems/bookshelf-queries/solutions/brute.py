import sys

# Brute force: keep one log of every book on any shelf, as (shelf, book) pairs in the order they were added.
# take searches the log from the end for the newest pair of that shelf; count walks the whole log.
data = sys.stdin.read().split()
s, q = int(data[0]), int(data[1])
log = []
out = []
pos = 2
for _ in range(q):
    kind, i = data[pos], int(data[pos + 1])
    pos += 2
    if kind == "add":
        log.append((i, int(data[pos])))
        pos += 1
    elif kind == "take":
        found = -1
        for k in range(len(log) - 1, -1, -1):
            if log[k][0] == i:
                found = k
                break
        if found == -1:
            out.append("EMPTY")
        else:
            out.append(str(log[found][1]))
            log.pop(found)
    else:
        out.append(str(sum(1 for shelf, _ in log if shelf == i)))
print("\n".join(out))
