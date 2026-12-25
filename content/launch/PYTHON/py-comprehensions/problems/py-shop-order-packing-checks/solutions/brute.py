def main():
    m, q = map(int, input().split())
    stock = input().split()
    loose = input().split()
    for _ in range(q):
        codes = [int(x) for x in input().split()][1:]
        ok = len(codes) > 0
        a = 0
        for c in codes:
            a += 1
            if stock[c - 1] == "0":
                ok = False
                break
        bag = False
        b = 0
        for c in codes:
            b += 1
            if loose[c - 1] == "1":
                bag = True
                break
        print("YES" if ok else "NO", a, "YES" if bag else "NO", b)


main()
