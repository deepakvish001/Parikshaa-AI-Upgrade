import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    budget, price = data[0], data[1:]
    best = [(0, "0")]

    def go(digit, left, text):
        if digit == 0:
            if left == 0 and (len(text), text) > best[0]:
                best[0] = (len(text), text)
            return
        for many in range(left // price[digit - 1] + 1):
            go(digit - 1, left - many * price[digit - 1], text + str(digit) * many)

    go(9, budget, "")
    print(best[0][1])


main()
