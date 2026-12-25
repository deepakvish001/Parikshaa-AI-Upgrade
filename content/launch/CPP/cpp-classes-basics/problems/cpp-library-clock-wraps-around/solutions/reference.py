import sys


def show(t):
    return "%02d:%02d" % divmod(t, 60)


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        h1, m1, h2, m2, d = data[1 + 5 * i:6 + 5 * i]
        a = (h1 * 60 + m1) % 1440
        b = (h2 * 60 + m2) % 1440
        print(show(a), show(b), show((a + d) % 1440), (b - a) % 1440)


main()
