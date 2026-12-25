def main():
    r, c, tank, q = map(int, input().split())
    orders = [tuple(map(int, input().split())) for _ in range(q)]
    done = []
    used = 0
    read = 0
    code = 0
    for i, j, a in orders:
        read += 1
        if used + a > tank:
            break
        used += a
        done.append((i, j, a))
        total = 0
        for x, y, b in done:
            if x == i and y == j:
                total += b
        code = (code * 131 + i * 1000003 + j * 10007 + total) % 1000000007
    print(len(done), read, tank - used)
    print(code)
    cells = {}
    for x, y, b in done:
        cells[x, y] = cells.get((x, y), 0) + b
    for x in range(r):
        print(" ".join(str(cells.get((x, y), 0)) for y in range(c)))


main()
