def main():
    data = list(map(int, open(0).read().split()))
    r, pos = data[0], 1
    rows = []
    for _ in range(r):
        n = data[pos]
        rows.append(data[pos + 1:pos + 1 + n])
        pos += 1 + n
    q = data[pos]
    pos += 1
    seats = [(i, j) for i in range(r) for j in range(len(rows[i]))]
    for _ in range(q):
        kind, x = data[pos], data[pos + 1]
        pos += 2
        if kind == 1:
            if x <= len(seats):
                i, j = seats[x - 1]
                print(rows[i][j])
            else:
                print("none")
        elif kind == 2:
            v = data[pos]
            pos += 1
            if x <= len(seats):
                i, j = seats[x - 1]
                rows[i][j] = v
            else:
                print("none")
        else:
            total = 0
            for row in rows:
                if len(row) >= x:
                    total += row[x - 1]
            print(total)
    for row in rows:
        print(" ".join(map(str, [len(row)] + row)))


main()
