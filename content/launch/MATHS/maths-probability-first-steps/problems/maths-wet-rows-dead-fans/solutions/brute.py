import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c, m, k = data[:4]
    wet = data[4:4 + m]
    dead = data[4 + m:]
    good = 0
    for row in range(1, r + 1):
        for col in range(1, c + 1):
            if row not in wet and col not in dead:
                good += 1
    if good == 0:
        print(0, 1)
        return
    low = 1
    for d in range(2, good + 1):
        if good % d == 0 and r * c % d == 0:
            low = d
    print(good // low, r * c // low)


main()
