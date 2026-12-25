import sys


def main():
    data = sys.stdin.read().split()
    seated = []
    total = 0
    for i in range(int(data[0])):
        row, letter = int(data[1 + 2 * i]), data[2 + 2 * i]
        for r, s in seated:
            if r != row:
                continue
            if letter in "ABC" and s in "ABC" and s > letter:
                total += 1
            if letter in "DEF" and s in "DEF" and s < letter:
                total += 1
        seated.append((row, letter))
    print(total)


main()
