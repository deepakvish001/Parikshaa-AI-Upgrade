import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2::2]]
    b = [int(x) for x in data[3::2]]
    base = sum(a)
    options = [base] + [base - x + y for x, y in zip(a, b)]
    good = [t for t in options if t % k == 0]
    print(min(good) if good else -1)


main()
