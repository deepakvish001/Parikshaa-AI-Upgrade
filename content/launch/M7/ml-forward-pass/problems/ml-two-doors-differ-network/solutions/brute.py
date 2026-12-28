import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        k, m, n = data[at:at + 3]
        at += 3
        pairs = []
        for _ in range(m):
            pairs.append((data[at], data[at + 1]))
            at += 2
        for _ in range(n):
            row = data[at:at + k]
            at += k
            print(" ".join("1" if row[p] != row[q] else "0" for p, q in pairs))


main()
