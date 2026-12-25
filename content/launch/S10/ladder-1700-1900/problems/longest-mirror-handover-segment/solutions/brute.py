import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    s, partner = data[2], data[3]
    for k in range(q):
        l, r = int(data[4 + 2 * k]), int(data[5 + 2 * k])
        piece = s[l - 1:r]
        best = 0
        for i in range(len(piece)):
            for j in range(i + 1, len(piece) + 1):
                t = piece[i:j]
                if len(t) > best and all(partner[ord(x) - 97] == y for x, y in zip(t, reversed(t))):
                    best = len(t)
        print(best)


main()
