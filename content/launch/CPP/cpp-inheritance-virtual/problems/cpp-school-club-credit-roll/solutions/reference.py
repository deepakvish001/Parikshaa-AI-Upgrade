def main():
    n, q = map(int, input().split())
    kinds = list(map(int, input().split()))
    total = 0
    for _ in range(q):
        i, h = map(int, input().split())
        k = kinds[i - 1]
        if k == 1:
            name, c = "sports", 3 * h
        elif k == 2:
            name, c = "music", 2 * h + (5 if h >= 4 else 0)
        else:
            name, c = "monitor", 10 if h > 0 else 0
        total += c
        print(name, c)
    print(total)


main()
