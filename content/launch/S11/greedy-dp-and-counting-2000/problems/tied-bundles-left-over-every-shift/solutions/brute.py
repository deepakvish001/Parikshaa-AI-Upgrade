import sys


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1:]]
    total = 0
    for start in range(len(a)):
        pile = []
        for level in a[start:]:
            while pile and pile[-1] == level:
                pile.pop()
                level += 1
            pile.append(level)
            total += len(pile)
    print(total)


main()
