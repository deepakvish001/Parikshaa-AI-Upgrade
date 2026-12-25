import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, b, c = d[0], d[1], d[2]
    keep = []
    code = 0
    for x in d[3:3 + n]:
        y = x + b
        if y > 100:
            y = 100
        if not y < c:
            keep.append(str(y))
            code = (code + code + code + y) % 1000
    print(" ".join(keep) if keep else "none")
    print(code)


main()
