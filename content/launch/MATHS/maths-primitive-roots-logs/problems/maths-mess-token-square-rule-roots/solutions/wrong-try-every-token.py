import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        a, b, c, p = [int(v) for v in data[4 * i + 1:4 * i + 5]]
        if a == 0 and b == 0 and c == 0:
            print(-1)
            continue
        won = [x for x in range(p) if (a * x * x + b * x + c) % p == 0]
        print(len(won), *won)


main()
