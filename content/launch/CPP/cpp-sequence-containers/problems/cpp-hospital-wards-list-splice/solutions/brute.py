def main():
    w, q = map(int, input().split())
    wards = [[] for _ in range(w + 1)]
    visits = {}
    last = 0
    for _ in range(q):
        t = list(map(int, input().split()))
        kind, a = t[0], t[1]
        if kind == 1:
            last += 1
            wards[a] = wards[a] + [last]
        elif kind == 2 and a != t[2]:
            wards[t[2]] = wards[t[2]] + wards[a]
            wards[a] = []
        elif kind == 3 and a != t[2] and wards[a]:
            wards[t[2]] = [wards[a][0]] + wards[t[2]]
            wards[a] = wards[a][1:]
        elif kind == 4 and a != t[2]:
            cut = max(0, len(wards[a]) - t[3])
            wards[t[2]] = wards[t[2]] + wards[a][cut:]
            wards[a] = wards[a][:cut]
        elif kind == 5:
            line = wards[a]
            print(len(line), line[0] if line else -1, line[-1] if line else -1)
        elif kind == 6:
            visits[a] = visits.get(a, 0) + 1
            print(visits[a])
    for i in range(1, w + 1):
        h = 0
        for v in wards[i]:
            h = (h * 131 + v) % 1000000007
        print(len(wards[i]), h)


main()
