import sys


def main():
    data = sys.stdin.read().split()
    n, k, s = int(data[0]), int(data[1]), data[2]
    best, at = 0, 0
    for i in range(n):
        count = {}
        bad = 0
        for j in range(i, n):
            c = s[j]
            count[c] = count.get(c, 0) + 1
            if count[c] == 1:
                bad += 1
            if count[c] == k:
                bad -= 1
            if bad == 0 and j - i + 1 > best:
                best, at = j - i + 1, i + 1
    print(best, at)


main()
