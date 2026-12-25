def main():
    n, q = map(int, input().split())
    herd = []
    belled = []
    tags = 0

    def add(w, b):
        nonlocal tags
        tags += 1
        cow = [tags, w, b]
        herd.append(cow)
        if b:
            belled.append(cow)

    for _ in range(n):
        add(*map(int, input().split()))
    for _ in range(q):
        t = list(map(int, input().split()))
        if t[0] == 1:
            add(t[1], t[2])
        elif t[0] == 2:
            keep = [c for c in herd if c[2] or c[1] >= t[1]]
            print(len(herd) - len(keep))
            herd = keep
        elif t[0] == 3:
            if t[1] > len(belled):
                print(-1)
            else:
                belled[t[1] - 1][1] += t[2]
                print(belled[t[1] - 1][1])
        else:
            if herd:
                print(len(herd), herd[0][0], herd[-1][0])
            else:
                print(0, -1, -1)
    if herd:
        print(*[c[0] for c in herd])
    else:
        print("-")


main()
