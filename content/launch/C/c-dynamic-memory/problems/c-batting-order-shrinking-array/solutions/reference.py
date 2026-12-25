import sys


def main():
    data = iter(sys.stdin.read().split())
    q = int(next(data))
    a = []
    cap = 0
    out = []
    for _ in range(q):
        k = int(next(data))
        if k == 1 or k == 4:
            pos = int(next(data)) if k == 1 else len(a)
            v = int(next(data))
            if pos > len(a):
                out.append("no")
                continue
            old = cap
            if len(a) == cap:
                cap = 2 if cap == 0 else cap * 2
            a.insert(pos, v)
            if cap != old:
                out.append(f"{len(a)} {cap}")
        else:
            pos = int(next(data))
            if pos >= len(a):
                out.append("no")
            elif k == 3:
                out.append(str(a[pos]))
            else:
                old = cap
                del a[pos]
                if not a:
                    cap = 0
                elif len(a) <= cap // 4:
                    cap //= 2
                if cap != old:
                    out.append(f"{len(a)} {cap}")
    out.append("held " + ("1" if a else "0"))
    out.append("held 0")
    print("\n".join(out))


main()
