import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    adj = [[] for _ in range(n + 1)]

    def walk(start):
        seen = {start: (1, 0)}
        order = [start]
        x = None
        for u in order:
            su, du = seen[u]
            for v, s in adj[u]:
                sv, dv = -su, s - du
                if v not in seen:
                    seen[v] = (sv, dv)
                    order.append(v)
                else:
                    so, do = seen[v]
                    if so != sv:
                        x = (dv - do) // (so - sv)
        return seen, x

    at = 2
    for _ in range(q):
        kind, a, b = data[at], int(data[at + 1]), int(data[at + 2])
        at += 3
        if kind == "+":
            s = int(data[at])
            at += 1
            adj[a].append((b, s))
            adj[b].append((a, s))
            continue
        seen, x = walk(a)
        sa, da = seen[a]
        if b in seen:
            sb, db = seen[b]
            if sa + sb == 0:
                print(da + db)
            elif x is not None:
                print(sa * x + da + sb * x + db)
            else:
                print(-1)
        else:
            other, y = walk(b)
            sb, db = other[b]
            print(sa * x + da + sb * y + db if x is not None and y is not None else -1)


main()
