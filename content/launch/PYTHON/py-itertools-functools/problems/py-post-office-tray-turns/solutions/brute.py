def main():
    k, skip, take = map(int, input().split())
    lists = [list(map(int, input().split()))[1:] for _ in range(k)]
    order = []
    row = 0
    while row < 20000:
        for tray in lists:
            if row < len(tray):
                order.append(tray[row])
        row += 1
    part = order[skip:skip + take]
    print(" ".join(map(str, part)) if part else "EMPTY")


main()
