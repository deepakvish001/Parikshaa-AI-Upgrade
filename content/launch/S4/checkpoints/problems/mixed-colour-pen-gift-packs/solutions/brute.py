import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    stock = data[2:]
    packs = 0
    while True:
        p = packs + 1
        usable = 0
        for s in stock:
            usable += s if s < p else p
        if usable < p * k:
            break
        packs = p
    print(packs)


main()
