def main():
    for _ in range(int(input())):
        a = list(map(int, input().split()))
        n, sales = a[0], a[2:]
        c = {}
        for s in sales:
            c[s] = c.get(s, 0) + 1
        best = 0
        if c:
            top = max(c.values())
            best = min(k for k in c if c[k] == top)
        print(n - len(c), best, 0)


main()
