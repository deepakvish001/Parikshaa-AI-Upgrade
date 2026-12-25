import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        m, a, s, u, n, b, t, v = map(int, data[8 * i + 1:8 * i + 9])
        answer = -1
        x, y = s, t
        for k in range(m * n):
            if x == u and y == v:
                answer = k
                break
            x = (x + a) % m
            y = (y + b) % n
        print(answer)


main()
