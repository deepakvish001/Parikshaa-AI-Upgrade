import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    jobs = sorted(zip(data[1::2], data[2::2]), key=lambda p: p[0] / p[1])
    a = b = total = 0
    for t, w in jobs:
        if a + t <= b + 2 * t:
            a += t
            total += w * a
        else:
            b += 2 * t
            total += w * b
    print(total)


main()
