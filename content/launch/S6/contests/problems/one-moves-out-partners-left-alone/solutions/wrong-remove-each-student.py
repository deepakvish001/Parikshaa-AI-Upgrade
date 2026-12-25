import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    pairs = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    had = set()
    for a, b in pairs:
        had.add(a)
        had.add(b)
    best, most = 1, -1
    for out in range(1, n + 1):
        still = set()
        for a, b in pairs:
            if a != out and b != out:
                still.add(a)
                still.add(b)
        alone = len(had - still - {out})
        if alone > most:
            best, most = out, alone
    print(best, most)


main()
