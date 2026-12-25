def main():
    n, q = map(int, input().split())
    w = list(map(int, input().split()))
    cur = list(range(n))
    start = 0
    for _ in range(q):
        t = input().split()
        if t[0] == "R":
            cur = list(range(n))
            start = 0
        else:
            f, c = int(t[1]), int(t[2])
            keep = [x for i, x in enumerate(cur) if f <= i < f + c]
            if keep:
                start = keep[0]
            else:
                start = start + sorted([0, f, len(cur)])[1]
            cur = keep
        print(start, len(cur), max([w[x] for x in cur], default=0))


main()
