import sys


def main():
    it = iter(sys.stdin.read().split())
    q = int(next(it))
    parent = [None, 0]
    own = [None, {}]
    out = []

    def holder(i, key):
        while i and key not in own[i]:
            i = parent[i]
        return i

    for _ in range(q):
        op = next(it)
        i = int(next(it))
        if op == "new":
            parent.append(i)
            own.append({})
            continue
        key = next(it)
        if op == "set":
            own[i][key] = int(next(it))
        elif op == "add":
            d = int(next(it))
            h = holder(i, key)
            if h:
                own[h][key] += d
                out.append(str(own[h][key]))
            else:
                out.append("none")
        elif op == "del":
            removed = 1 if own[i].pop(key, None) is not None else 0
            h = holder(i, key)
            out.append(f"{removed} {own[h][key] if h else 'none'}")
        else:
            steps = count = 0
            first = None
            value = None
            j = i
            while j:
                if key in own[j]:
                    count += 1
                    if first is None:
                        first = steps
                        value = own[j][key]
                j = parent[j]
                steps += 1
            out.append("none" if first is None else f"{value} {first} {count}")
    print("\n".join(out) if out else "done")


main()
