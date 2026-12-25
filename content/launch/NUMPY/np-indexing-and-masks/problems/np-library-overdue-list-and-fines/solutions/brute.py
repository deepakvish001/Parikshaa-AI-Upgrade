def main():
    t = int(input())
    for _ in range(t):
        n, limit, rate = map(int, input().split())
        days = list(map(int, input().split()))
        books = []
        fines = []
        for i in range(n):
            if days[i] > limit:
                books.append(i + 1)
                fines.append((days[i] - limit) * rate)
            else:
                fines.append(0)
        print(len(books), *books)
        print(*fines)


main()
