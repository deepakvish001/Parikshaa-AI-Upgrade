def main():
    for _ in range(int(input())):
        m, n = map(int, input().split())
        qty = [list(map(int, input().split())) for _ in range(m)]
        price = list(map(int, input().split()))
        rent = list(map(int, input().split()))
        for i in range(m):
            print(*[qty[i][j] * price[j] - rent[i] for j in range(n)])


main()
