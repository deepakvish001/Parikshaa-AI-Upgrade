def main():
    q = int(input())
    nxt = {0: 0}
    prv = {0: 0}

    def put(x, y):
        z = nxt[y]
        nxt[y] = x
        prv[x] = y
        nxt[x] = z
        prv[z] = x

    def drop(x):
        a, b = prv.pop(x), nxt.pop(x)
        nxt[a] = b
        prv[b] = a

    for _ in range(q):
        p = input().split()
        if p[0] == "A":
            put(int(p[1]), int(p[2]))
        elif p[0] == "D":
            drop(int(p[1]))
        elif p[0] == "M":
            x, y = int(p[1]), int(p[2])
            if x != y:
                drop(x)
                put(x, y)
        else:
            print(nxt[0], prv[0])
    for links in (nxt, prv):
        out = []
        c = links[0]
        while c:
            out.append(c)
            c = links[c]
        print(*out) if out else print("empty")


main()
