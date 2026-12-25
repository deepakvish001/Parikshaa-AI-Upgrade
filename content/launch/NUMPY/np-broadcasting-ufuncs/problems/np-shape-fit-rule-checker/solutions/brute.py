def main():
    for _ in range(int(input())):
        a = list(map(int, input().split()))[1:]
        b = list(map(int, input().split()))[1:]
        out = []
        ok = True
        while a or b:
            x = a.pop() if a else 1
            y = b.pop() if b else 1
            if x == 1:
                out.append(y)
            elif y == 1 or x == y:
                out.append(x)
            else:
                ok = False
                break
        if ok:
            print(len(out), *out[::-1])
        else:
            print("NO")


main()
