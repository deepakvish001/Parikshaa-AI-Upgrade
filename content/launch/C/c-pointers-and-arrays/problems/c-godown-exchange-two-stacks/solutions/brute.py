def main():
    n, q = map(int, input().split())
    row = list(map(int, input().split()))
    for _ in range(q):
        i, x, j, y = map(int, input().split())
        start, b = i - 1, j - 1
        for t in range(y):
            row.insert(start + t, row.pop(b + t))
        end = start + y + (b - start - x) + x
        for _ in range(x):
            row.insert(end - 1, row.pop(start + y))
    print(*row)


main()
