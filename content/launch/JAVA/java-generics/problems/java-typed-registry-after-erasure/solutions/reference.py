import sys


def main():
    import sys
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    store = {}
    out = []
    declared = {"int": "int", "num": "num", "str": "str", "words": "list", "nums": "list"}
    for n in range(1, q + 1):
        p = lines[n].split()
        op = p[0]
        if op in declared:
            key = (p[1], declared[op])
            if op in ("int", "num"):
                value = ("i", str(int(p[2])))
            elif op == "str":
                value = ("s", p[2])
            elif op == "words":
                value = ("l", "[" + p[2] + "]")
            else:
                value = ("l", "[" + str(int(p[2])) + "]")
            out.append("replaced" if key in store else "new")
            store[key] = value
        elif op == "sneak":
            out.append("refused")
        elif op == "get":
            value = store.get((p[2], p[1]))
            out.append("-" if value is None else value[1])
        elif op == "del":
            out.append("yes" if store.pop((p[2], p[1]), None) is not None else "no")
        else:
            fits = {"int": "i", "num": "i", "str": "s", "list": "l", "any": "isl"}[p[1]]
            out.append(str(sum(1 for v in store.values() if v[0] in fits)))
    print("\n".join(out))


main()
