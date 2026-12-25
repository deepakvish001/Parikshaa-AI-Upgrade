def main():
    d = iter(__import__("sys").stdin.read().split())
    for _ in range(int(next(d))):
        n, w = int(next(d)), int(next(d))
        a = [next(d) for _ in range(n)]
        rows = []
        for c in range(w):
            row = []
            i = c
            while i < n:
                row.append(a[i])
                i += w
            rows.append(row)
        print(w, len(rows[0]))
        for row in rows:
            print(*row)
        print(*[x for row in rows for x in row])


main()
