import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    U, D, a = data[1], data[2], data[3:]

    def follow(seq, up, down):
        b, error = seq[0], 0
        for x in seq[1:]:
            b = min(max(x, b - down), b + up)
            error += abs(x - b)
        return error

    print(min(follow(a, U, D), follow(a[::-1], D, U)))


main()
