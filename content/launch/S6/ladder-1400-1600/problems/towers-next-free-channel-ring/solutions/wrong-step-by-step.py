import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    taken = [False] * n
    out = []
    for x in data[2:2 + q]:
        c = x - 1
        while taken[c]:
            c = (c + 1) % n
        taken[c] = True
        out.append(c + 1)
    print(*out)


main()
