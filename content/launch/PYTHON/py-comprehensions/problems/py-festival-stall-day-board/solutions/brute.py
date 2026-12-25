def main():
    for _ in range(int(input())):
        total = 0
        busy = None
        calm = None
        for _ in range(int(input())):
            name, c, x = input().split()
            c = int(c)
            x = int(x)
            total += c
            if busy is None or c > busy[1] or (c == busy[1] and x < busy[2]):
                busy = (name, c, x)
            if calm is None or x < calm[2] or (x == calm[2] and c >= calm[1]):
                calm = (name, c, x)
        print(total, busy[0] if busy else "NONE", calm[0] if calm else "NONE")


main()
