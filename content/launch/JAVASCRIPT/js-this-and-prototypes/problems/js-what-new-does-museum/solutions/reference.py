import sys


def main():
    it = iter(sys.stdin.read().split())
    q = int(next(it))
    tag = [0] * 6
    cards = {}
    records = []
    out = []

    def line(r):
        if r[0] == "obj":
            _, kind, total, fields = r
            return f"{kind} {total} {tag[kind]} {fields}"
        return r[1]

    for _ in range(q):
        op = next(it)
        if op == "tag":
            t = int(next(it))
            tag[t] = int(next(it))
        elif op == "show":
            out.append(line(records[int(next(it)) - 1]))
        else:
            t = int(next(it))
            k = int(next(it))
            a = [int(next(it)) for _ in range(k)]
            if t == 1:
                r = ("obj", 1, a[0] + a[1], 2)
            elif t == 2:
                if a[0] not in cards:
                    cards[a[0]] = ("obj", 2, a[0] + a[1], 2)
                r = cards[a[0]]
            elif t == 3:
                r = ("obj", 3, a[0], 2)
            elif t == 4:
                if a[0] % 2:
                    r = ("other", f"fn {2 * a[0]}")
                else:
                    r = ("other", f"list {a[0]} {a[0] + 1}")
            else:
                r = ("obj", 5, k + sum(a), 2)
            records.append(r)
            out.append(line(r))
    print("\n".join(out) if out else "closed")


main()
