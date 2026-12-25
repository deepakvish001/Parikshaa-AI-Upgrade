def main():
    data = list(map(int, open(0).read().split()))
    n = data[0]
    a = sorted(data[1:1 + n])
    mod = 10**9 + 7
    total = 0
    for i in range(n):
        ways = 1
        for j in range(i + 1, n):
            total = (total + (a[j] - a[i]) * ways) % mod
            ways = ways * 2 % mod
    print(total)


main()
