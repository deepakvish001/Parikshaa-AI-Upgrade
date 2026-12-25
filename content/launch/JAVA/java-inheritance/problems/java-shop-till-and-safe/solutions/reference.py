import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    cash, safe, served = data[0], 0, 0
    for i in range(data[1]):
        op, x = data[2 + 2 * i], data[3 + 2 * i]
        if op == 1:
            cash += x
            served += 1
            print(cash, safe)
        elif op == 2:
            if x <= cash + safe:
                missing = max(0, x - cash)
                safe -= missing
                cash = cash + missing - x
                served += 1
                print("yes", cash, safe)
            else:
                print("no", cash, safe)
        else:
            extra = max(0, cash - x)
            cash -= extra
            safe += extra
            print(cash, safe)
    print(served)


main()
