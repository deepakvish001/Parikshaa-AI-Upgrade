import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        a, b, m, L, R = map(int, data[1 + 5 * i:6 + 5 * i])
        x, total = 1 % m, 0
        for n in range(R + 1):
            if n >= L and x == b:
                total += 1
            x = x * a % m
        print(total)


main()
