import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    best, most = 0, -1
    for i in range(data[0]):
        x, y = data[2 * i + 1], data[2 * i + 2]
        rounds = 0
        while x and y:
            if x >= y:
                while x >= y:
                    x -= y
            else:
                while y >= x:
                    y -= x
            rounds += 1
        if rounds > most:
            best, most = i + 1, rounds
    print(best, most)


main()
