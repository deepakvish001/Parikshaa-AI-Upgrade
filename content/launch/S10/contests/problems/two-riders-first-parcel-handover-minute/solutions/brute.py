import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for c in range(data[0]):
        s, a, t, b, d = data[1 + 5 * c: 6 + 5 * c]
        if b > a:
            s, a, t, b = t, b, s, a
        common, other = a, b
        while other:
            common, other = other, common % other
        answer = -1
        for i in range(max(0, t - s) // a + b // common + 3):
            x = s + i * a
            y = t + max(0, (x - d - t + b - 1) // b) * b
            if y <= x + d:
                answer = max(x, y)
                break
        print(answer)


main()
