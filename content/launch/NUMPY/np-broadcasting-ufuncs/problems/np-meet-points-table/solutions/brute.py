def main():
    t = int(input())
    for _ in range(t):
        a, e = map(int, input().split())
        race = list(map(int, input().split()))
        marks = [list(map(int, input().split())) for _ in range(a)]
        best = []
        for v in range(e):
            seen = [row[v] for row in marks if row[v] > 0]
            if not seen:
                best.append(0)
            elif race[v]:
                best.append(min(seen))
            else:
                best.append(max(seen))
        champion = 0
        top = (-1, -1)
        totals = []
        for i in range(a):
            line = []
            for v in range(e):
                m = marks[i][v]
                if m == 0:
                    line.append(0)
                elif race[v]:
                    line.append(1000 * best[v] // m)
                else:
                    line.append(1000 * m // best[v])
            print(*line)
            key = (sum(line), line.count(1000))
            totals.append(key[0])
            if key > top:
                top = key
                champion = i
        print(*totals)
        print(champion)


main()
