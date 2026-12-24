import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()][1:]
    money = {}
    for w in data:
        money[w] = money.get(w, 0) + w
    before = last = 0
    for w in sorted(money):
        before, last = last, max(last, before + money[w])
    print(last)


main()
