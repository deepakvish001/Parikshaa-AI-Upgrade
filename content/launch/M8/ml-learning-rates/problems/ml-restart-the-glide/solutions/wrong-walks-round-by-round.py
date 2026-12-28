import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        high, low, first, mult, fade, q = data[at:at + 6]
        high, low, fade = float(high), float(low), float(fade)
        at += 6
        for word in data[at:at + int(q)]:
            place, size, number, above = int(word), int(first), 0, high - low
            while place >= size:
                place -= size
                size *= int(mult)
                number += 1
                above *= fade
            print("%d %.9f" % (number, low + above * (1 + math.cos(math.pi * place / size)) / 2))
        at += int(q)


main()
