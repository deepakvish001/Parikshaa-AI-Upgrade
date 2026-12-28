import sys


def calendar():
    number = {}
    passed = 0
    for y in range(1900, 2100):
        for m in range(1, 13):
            if m == 2:
                size = 28
                if y % 400 == 0 or (y % 4 == 0 and y % 100 != 0):
                    size = 29
            elif m in (4, 6, 9, 11):
                size = 30
            else:
                size = 31
            for d in range(1, size + 1):
                number[(d, m, y)] = passed
                passed += 1
    return number


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    number = calendar()
    at = 1
    for _ in range(data[0]):
        n, copies, pivot = data[at:at + 3]
        at += 3
        days, swapped, hopeless = [], 0, 0
        for _ in range(n):
            d, m, y = data[at:at + 3]
            at += 3
            if 0 <= y <= 99:
                y += 2000 if y <= pivot else 1900
            if (d, m, y) in number:
                days.append(number[(d, m, y)])
            elif (m, d, y) in number:
                days.append(number[(m, d, y)])
                swapped += 1
            else:
                days.append(-1)
                hopeless += 1
        print(" ".join(map(str, days)))
        print(swapped * copies, hopeless * copies, sum(days) * copies)


main()
