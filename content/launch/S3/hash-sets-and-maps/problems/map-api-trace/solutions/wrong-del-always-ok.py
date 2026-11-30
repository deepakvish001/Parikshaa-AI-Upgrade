import sys

# Bug: del removes the key if it is there, but prints OK in every case, even for a key that
# was never in the map.
data = sys.stdin.buffer.read().split()
q = int(data[0])
p = 1
store = {}
out = []
for _ in range(q):
    op = data[p].decode()
    if op == "size":
        p += 1
        out.append(str(len(store)))
        continue
    k = data[p + 1].decode()
    p += 2
    if op == "set":
        store[k] = int(data[p])
        p += 1
    elif op == "get":
        v = store.get(k)
        out.append("MISSING" if v is None else str(v))
    elif op == "del":
        store.pop(k, None)
        out.append("OK")
    else:
        store[k] = store.get(k, 0) + 1
        out.append(str(store[k]))
sys.stdout.write("\n".join(out) + "\n")
