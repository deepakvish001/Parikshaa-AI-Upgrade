import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    bat, ball = data[1], data[2]
    good = 0
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            total += 1
            if (bat[i] == "1" or bat[j] == "1") and (ball[i] == "1" or ball[j] == "1"):
                good += 1
    x, y = good, total
    while y:
        x, y = y, x % y
    print(good // x, total // x)


main()
