def main():
    for _ in range(int(input())):
        m, n = map(int, input().split())
        for _ in range(m):
            row = list(map(int, input().split()))
            hr = 0
            for p in row:
                q, r = divmod(p, 100)
                if r >= 50:
                    q += 1
                hr += q
            q, r = divmod(sum(row), 100)
            if r > 50 or (r == 50 and q % 2 == 1):
                q += 1
            print(hr, q)


main()
