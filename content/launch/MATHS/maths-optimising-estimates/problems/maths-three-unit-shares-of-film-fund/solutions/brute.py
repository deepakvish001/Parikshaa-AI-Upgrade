import sys


def main():
    p, q = map(int, sys.stdin.read().split())
    limit = 6 * q * q + 10
    count, best = 0, 0
    for x in range(1, limit):
        for y in range(x + 1, limit):
            top = p * x * y - q * (x + y)
            bottom = q * x * y
            if top > 0 and bottom % top == 0 and bottom // top > y:
                count += 1
                z = bottom // top
                if best == 0 or z < best:
                    best = z
    print(count, best)


main()
