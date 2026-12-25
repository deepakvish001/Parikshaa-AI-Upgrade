import sys


def main():
    data = sys.stdin.read().split()
    secret, guess = data[0], data[1]
    a = [0] * 10
    b = [0] * 10
    placed = 0
    for s, g in zip(secret, guess):
        if s == g:
            placed += 1
        else:
            a[int(s)] += 1
            b[int(g)] += 1
    print(placed, sum(min(a[d], b[d]) for d in range(1, 10)))


main()
