import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, left = data[0], data[1]
    items = sorted(zip(data[2::2], data[3::2]), key=lambda x: -x[1] / x[0])
    got = 0
    for p, s in items:
        if p <= left:
            left -= p
            got += s
    print(got)


main()
