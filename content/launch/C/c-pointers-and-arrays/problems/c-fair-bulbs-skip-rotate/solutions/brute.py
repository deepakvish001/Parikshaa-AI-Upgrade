def main():
    n, q = map(int, input().split())
    a = list(map(int, input().split()))
    for _ in range(q):
        s, d, m, k = map(int, input().split())
        places = [s - 1 + i * d for i in range(m)]
        for _ in range(k % m):
            last = a[places[-1]]
            for i in range(m - 1, 0, -1):
                a[places[i]] = a[places[i - 1]]
            a[places[0]] = last
    print(*a)


main()
