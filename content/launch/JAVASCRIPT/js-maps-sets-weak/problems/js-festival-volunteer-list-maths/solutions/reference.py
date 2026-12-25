import sys


def main():
    it = iter(sys.stdin.read().split())
    lists = {}
    out = []
    for _ in range(int(next(it))):
        op = next(it)
        x = next(it)
        if op == "list":
            k = int(next(it))
            lists[x] = dict.fromkeys(next(it) for _ in range(k))
        elif op == "add":
            lists[x][next(it)] = None
        elif op == "show":
            out.append(" ".join([str(len(lists[x]))] + list(lists[x])))
        else:
            a = lists[next(it)]
            b = lists[next(it)]
            if op == "any":
                lists[x] = {**a, **b}
            elif op == "both":
                lists[x] = {n: None for n in a if n in b}
            else:
                lists[x] = {n: None for n in a if n not in b}
    out.append("end")
    print("\n".join(out))


main()
