import sys

store = {}
out = []


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    p = 1
    for _ in range(q):
        op = data[p].decode()
        if op == "size":
            p += 1
            out.append(str(len(store)))   # viz: size
            continue
        k = data[p + 1].decode()
        p += 2
        if op == "set":
            v = int(data[p])
            p += 1
            store[k] = v   # viz: set
        elif op == "get":
            # Read with get(k, None): looking never adds the key.
            v = store.get(k)
            out.append("MISSING" if v is None else str(v))   # viz: get
        elif op == "del":
            out.append("OK" if store.pop(k, None) is not None else "MISSING")   # viz: del
        else:
            store[k] = store.get(k, 0) + 1
            out.append(str(store[k]))   # viz: inc
    sys.stdout.write("\n".join(out) + "\n")


main()
