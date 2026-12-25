import sys


def main():
    d = sys.stdin.read().split()
    n, q = int(d[0]), int(d[1])
    money = [0] * n
    p = 2
    for _ in range(q):
        cmd, i = d[p], int(d[p + 1]) - 1
        p += 2
        if cmd == "show":
            print(money[i], 0)
            continue
        if cmd == "give":
            j = int(d[p]) - 1
            p += 1
        x = int(d[p])
        p += 1
        if cmd == "scribble":
            continue
        if x <= 0 or (cmd != "add" and money[i] < x):
            print("no")
            continue
        if cmd == "add":
            money[i] += x
        else:
            money[i] -= x
            if cmd == "give":
                money[j] += x
        print("ok")
    print(*money)


main()
