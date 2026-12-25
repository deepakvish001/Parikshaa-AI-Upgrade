def main():
    k, q = map(int, input().split())
    lines = {}
    for _ in range(q):
        a = input().split()
        if a[0] == "1":
            lines.setdefault(int(a[1]), []).append(int(a[2]))
        else:
            fronts = [(v[0], c) for c, v in lines.items() if v]
            if not fronts:
                print(-1, -1)
                continue
            roll, c = min(fronts)
            lines[c].pop(0)
            print(roll, c)


main()
