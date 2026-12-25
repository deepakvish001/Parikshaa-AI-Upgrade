import sys


def main():
    t = iter(sys.stdin.read().split())
    n, q = int(next(t)), int(next(t))
    money = [int(next(t)) for _ in range(n)]
    for _ in range(q):
        at = int(next(t)) - 1
        for _ in range(int(next(t))):
            op = next(t)
            if op == "r":
                j = int(next(t)) - 1
                if money[j] > money[at]:
                    at = j
            elif op == "t":
                j = int(next(t)) - 1
                x = int(next(t))
                if j != at and money[at] >= x + 2:
                    money[at] -= x + 2
                    money[j] += x
            else:
                x = int(next(t))
                if op == "d":
                    money[at] += x
                elif money[at] >= x:
                    money[at] -= x
        print(at + 1, money[at])
    print(*money)


main()
