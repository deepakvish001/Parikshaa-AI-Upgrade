import sys


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1:]]
    best = None
    choices = [-1] + [i for i in range(len(a)) if a[i] < 0]
    for skip in choices:
        cash = 0
        need = 0
        for i in range(len(a)):
            if i != skip:
                cash += a[i]
                if -cash > need:
                    need = -cash
        if best is None or need < best:
            best = need
    print(best)


main()
