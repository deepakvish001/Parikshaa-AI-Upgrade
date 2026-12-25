import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    red = [int(x) for x in data[1:1 + n]]
    green = [int(x) for x in data[1 + n:]]
    total = 0
    while red:
        best = -1
        first = second = 0
        for i in range(len(red)):
            for j in range(len(green)):
                if red[i] ^ green[j] > best:
                    best = red[i] ^ green[j]
                    first, second = i, j
        total += best
        red.pop(first)
        green.pop(second)
    print(total)


main()
