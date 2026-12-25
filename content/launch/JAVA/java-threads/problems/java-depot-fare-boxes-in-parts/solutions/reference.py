def main():
    n, k = map(int, input().split())
    a = list(map(int, input().split()))
    total, best, money, at = 0, 0, -1, 0
    for b in range(k):
        size = n // k + (1 if b < n % k else 0)
        s = sum(a[at:at + size])
        at += size
        total += s
        if s > money:
            money, best = s, b + 1
    print(total, best, money)
    print(k)


main()
