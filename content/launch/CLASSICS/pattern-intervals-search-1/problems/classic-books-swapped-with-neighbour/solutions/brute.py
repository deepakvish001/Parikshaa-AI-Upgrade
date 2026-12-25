import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    shelf = data[2 : 2 + n]
    for code in data[2 + n : 2 + n + q]:
        place = -1
        for i in range(n):
            if shelf[i] == code:
                place = i + 1
                break
        print(place)


main()
