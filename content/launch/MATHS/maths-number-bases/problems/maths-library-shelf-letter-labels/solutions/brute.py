import sys


def main():
    data = sys.stdin.read().split()
    names = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    for i in range(int(data[0])):
        k, s, d = int(data[3 * i + 1]), data[3 * i + 2], int(data[3 * i + 3])
        inside = 0
        for c in s:
            inside = inside * k + names.index(c)
        place = sum(k ** j for j in range(1, len(s))) + inside + d
        if place < 0:
            print("NONE")
            continue
        length = 1
        while place >= k ** length:
            place -= k ** length
            length += 1
        print("".join(names[place // k ** (length - 1 - j) % k] for j in range(length)))


main()
