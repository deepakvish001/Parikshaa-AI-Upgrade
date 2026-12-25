def main():
    w, b, q = map(int, input().split())
    wards = [[None] * b for _ in range(w)]
    where = {}

    def show(i):
        if i is None or i not in where:
            print("no")
        else:
            x, y = where[i]
            p = wards[x][y]
            print(x + 1, y + 1, p[1], p[2])

    def put(p, x):
        if None not in wards[x]:
            return False
        y = wards[x].index(None)
        wards[x][y] = p
        where[p[0]] = (x, y)
        return True

    count = [0] * w
    for _ in range(q):
        c = input().split()
        t = c[0]
        if t == "W":
            print(count[int(c[1]) - 1])
            continue
        i = int(c[1])
        if t == "A":
            x = int(c[3]) - 1
            if i not in where and put([i, c[2], 0], x):
                count[x] += 1
                show(i)
            else:
                print("no")
        elif t == "D":
            if i in where:
                x, y = where.pop(i)
                print(wards[x][y][2])
                wards[x][y] = None
                count[x] -= 1
            else:
                print(-1)
        elif t == "T":
            x = int(c[2]) - 1
            if i not in where:
                print("no")
                continue
            ox, oy = where[i]
            if ox == x:
                show(i)
            elif put(wards[ox][oy], x):
                wards[ox][oy] = None
                count[ox] -= 1
                count[x] += 1
                show(i)
            else:
                print("no")
        elif t == "S":
            j = int(c[2])
            if i in where and j in where:
                (ax, ay), (cx, cy) = where[i], where[j]
                wards[ax][ay], wards[cx][cy] = wards[cx][cy], wards[ax][ay]
                where[i], where[j] = (cx, cy), (ax, ay)
                print(1)
            else:
                print(0)
        elif t == "N":
            if i in where:
                x, y = where[i]
                wards[x][y][2] += 1
            show(i)
        else:
            show(i)


main()
