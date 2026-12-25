import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    key = data[1:1 + n]
    out = []
    for mine in key:
        total = 0
        for other in key:
            if other >= mine:
                total += other
        out.append(total)
    print(*out)


main()
