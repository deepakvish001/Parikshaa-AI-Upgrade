import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        m, a, b = map(int, data[1 + 3 * i:4 + 3 * i])
        x = y = 1 % m
        answer = -1
        for t in range(1, m + 51):
            x = x * a % m
            y = y * b % m
            if x == y:
                answer = t
                break
        print(answer)


main()
