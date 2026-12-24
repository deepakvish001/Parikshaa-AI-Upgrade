import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    d = data[1]
    money = {}
    for w in data[2:]:
        money[w] = money.get(w, 0) + w
    before = last = 0
    previous = None
    for w in sorted(money):
        if previous is not None and w - previous <= d:
            before, last = last, max(last, before + money[w])
        else:
            before, last = last, last + money[w]
        previous = w
    print(last)


main()
