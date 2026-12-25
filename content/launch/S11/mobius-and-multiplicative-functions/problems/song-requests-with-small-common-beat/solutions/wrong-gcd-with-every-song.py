import sys
from math import gcd


def main():
    data = sys.stdin.read().split()
    at = 1
    songs = []
    for _ in range(int(data[0])):
        kind, x = data[at], int(data[at + 1])
        at += 2
        if kind == "1":
            songs.append(x)
        elif kind == "2":
            songs.remove(x)
        else:
            k = int(data[at])
            at += 1
            print(sum(1 for y in songs if gcd(x, y) <= k))


main()
