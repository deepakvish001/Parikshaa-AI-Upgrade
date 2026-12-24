import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, a, c = data[0], data[1], data[2]
    got = 0
    for j, w in sorted(zip(data[4::2], data[3::2]), reverse=True):
        if w <= a:
            a -= w
            got += j
        elif w <= c:
            c -= w
            got += j
    print(got)


main()
