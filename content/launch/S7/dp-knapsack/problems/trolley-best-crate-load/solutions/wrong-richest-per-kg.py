import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, W = data[0], data[1]
    items = sorted(zip(data[2::2], data[3::2]), key=lambda t: -t[1] / t[0])
    total = 0
    for w, p in items:
        if w <= W:
            W -= w
            total += p
    print(total)


main()
