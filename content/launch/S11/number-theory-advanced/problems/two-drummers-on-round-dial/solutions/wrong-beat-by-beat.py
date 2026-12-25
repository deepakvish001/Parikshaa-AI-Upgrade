import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, a, b = (int(x) for x in data[at:at + 4])
        at += 4
        x = y = behind = 0
        for _ in range(n):
            x = (x + a) % m
            y = (y + b) % m
            if x < y:
                behind += 1
        print(behind)


main()
