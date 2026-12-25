def main():
    d = iter(__import__("sys").stdin.read().split())
    for _ in range(int(next(d))):
        x, y, p = int(next(d)), int(next(d)), int(next(d))
        a = [int(next(d)) for _ in range(x)]
        b = [int(next(d)) for _ in range(y)]
        first = [0, 0]
        rest = [0, 0]
        rows = []
        i = 0
        while i * 6 < x or i * 6 < y:
            row = [sum(a[i * 6:i * 6 + 6]), sum(b[i * 6:i * 6 + 6])]
            rows.append(row)
            part = first if i < p else rest
            part[0] += row[0]
            part[1] += row[1]
            i += 1
        print(len(rows))
        for row in rows:
            print(*row)
        print(*first)
        print(*rest)


main()
