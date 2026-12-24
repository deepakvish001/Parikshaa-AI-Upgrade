import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    bride = data[2:2 + n]
    groom = data[2 + n:]
    total = 0
    for a in bride:
        for b in groom:
            for x, y in zip(a, b):
                if x != y:
                    break
                total += 1
    print(total)


main()
