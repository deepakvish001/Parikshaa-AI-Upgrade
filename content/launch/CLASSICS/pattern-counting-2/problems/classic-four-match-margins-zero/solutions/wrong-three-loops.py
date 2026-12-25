import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a, b, c, d = (data[1 + i * n:1 + (i + 1) * n] for i in range(4))
    last = {}
    for z in d:
        last[z] = last.get(z, 0) + 1
    total = 0
    for x in a:
        for y in b:
            for z in c:
                total += last.get(-x - y - z, 0)
    print(total)


main()
