def main():
    data = list(map(int, open(0).read().split()))
    rows = data[0]
    plot = [data[1 + 5 * i:6 + 5 * i] for i in range(rows)]
    pos = 1 + 5 * rows
    q = data[pos]
    pos += 1
    for _ in range(q):
        kind = data[pos]
        if kind == 1:
            r, c, v = data[pos + 1:pos + 4]
            plot[r - 1][c - 1] = v
            pos += 4
        elif kind == 2:
            print(sum(plot[data[pos + 1] - 1]))
            pos += 2
        elif kind == 3:
            c = data[pos + 1] - 1
            print(sum(row[c] for row in plot))
            pos += 2
        else:
            print(sum(map(sum, plot)))
            pos += 1
    print(sum(map(sum, plot)))


main()
