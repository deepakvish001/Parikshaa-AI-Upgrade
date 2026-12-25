import sys


def main():
    data = sys.stdin.read().split()
    n, side = int(data[0]), int(data[1])
    rules = [(int(data[2 + 3 * i]), int(data[3 + 3 * i]), int(data[4 + 3 * i])) for i in range(n)]
    total = 0
    for x in range(-side, side + 1):
        for y in range(-side, side + 1):
            for a, b, c in rules:
                if a * x + b * y > c:
                    break
            else:
                total += 1
    print(total)


main()
