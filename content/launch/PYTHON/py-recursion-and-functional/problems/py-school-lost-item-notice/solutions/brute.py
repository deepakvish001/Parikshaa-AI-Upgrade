import sys


def before(a, b):
    if int(a[1]) != int(b[1]):
        return int(a[1]) < int(b[1])
    if a[2] != b[2]:
        return a[2] > b[2]
    return a[0] > b[0]


def main():
    d = sys.stdin.read().split()
    n, limit = int(d[0]), int(d[1])
    done = []
    for i in range(n):
        r = (d[2 + 3 * i], d[3 + 3 * i], int(d[4 + 3 * i]))
        if r[2] >= limit:
            j = 0
            while j < len(done) and before(done[j], r):
                j += 1
            done.insert(j, r)
    print(" ".join(r[0] for r in done) if done else "none")


main()
