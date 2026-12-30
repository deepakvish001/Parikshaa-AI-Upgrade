q = int(input())
places, k = map(int, input().split())
pairs = [tuple(map(int, input().split())) for _ in range(k)]
since, there = [], []


def spots(parcel):
    return [(a * parcel + b) % places for a, b in pairs]


for _ in range(q - 1 - k):
    w = input().split()
    if w[0] == "add":
        since.append(int(w[1]))
        there.append(int(w[1]))
    elif w[0] == "gone":
        there = [p for p in there if p != int(w[1])]
    elif w[0] == "clean":
        since = there[:]
    elif w[0] == "marked":
        seen = []
        for p in since:
            seen += spots(p)
        print(len(set(seen)))
    else:
        missing = set(spots(int(w[1])))
        for p in since:
            missing -= set(spots(p))
        if missing:
            print("no read")
        else:
            print("found" if int(w[1]) in there else "wasted read")
