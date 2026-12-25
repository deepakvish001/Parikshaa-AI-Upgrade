def main():
    n, q = map(int, input().split())
    cards = [list(map(int, input().split())) for _ in range(n)]
    for _ in range(q):
        kind, i, x = map(int, input().split())
        a = cards[i - 1]
        if kind == 3:
            b = cards[x - 1]
            ok = 0
            if a[0] > 0:
                ok = 1
                if x != i:
                    a[0] -= 1
                    b[0] += 1
            print(ok, a[0], b[0])
            continue
        total = a[0] * 100 + a[1] + x
        new = [total // 100, total % 100]
        if kind == 1:
            cards[i - 1] = new
            print(new[0], new[1])
        else:
            print(new[0], new[1], a[0], a[1])


main()
