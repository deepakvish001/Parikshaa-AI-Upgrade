import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        n, a, b = (int(x) for x in data[1 + 3 * i:4 + 3 * i])
        line = list(range(1, n + 1))
        number, byes, met = 0, 0, False
        while not met:
            number += 1
            nxt = []
            for j in range(0, len(line) - 1, 2):
                pair = (line[j], line[j + 1])
                if a in pair and b in pair:
                    met = True
                nxt.append(a if a in pair else b if b in pair else pair[0])
            if len(line) % 2 == 1:
                if not met and line[-1] in (a, b):
                    byes += 1
                nxt.append(line[-1])
            line = nxt
        print(number, byes)


main()
