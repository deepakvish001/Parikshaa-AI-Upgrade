import sys


def main():
    it = iter(sys.stdin.read().split())
    base, m, q = int(next(it)), int(next(it)), int(next(it))
    head, branch = {}, {}
    for _ in range(m):
        where, name, value = next(it), next(it), next(it)
        (head if where == "h" else branch)[name] = value
    out = []
    calls = 0
    for _ in range(q):
        op, name = next(it), next(it)
        if op == "get":
            if name in branch:
                out.append(branch[name])
            elif name in head:
                out.append(head[name])
            else:
                calls += 1
                out.append(str(base * len(name)))
        elif op == "set":
            branch[name] = next(it)
        elif op == "head":
            head[name] = next(it)
        elif op == "del":
            branch.pop(name, None)
        else:
            out.append("yes" if name in branch or name in head else "no")
    out.append(f"calls {calls}")
    out.append(" ".join(["own"] + [f"{k}={v}" for k, v in branch.items()]))
    print("\n".join(out))


main()
