import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, d = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        sheets = []
        for _ in range(n + m):
            sheets.append([int(v) for v in data[at:at + d]])
            at += d
        for a in sheets[:n]:
            best, where = None, -1
            for j in range(m):
                far = 0
                for x, y in zip(a, sheets[n + j]):
                    far += (x - y) * (x - y)
                if best is None or far < best:
                    best, where = far, j
            print("%d %.6f" % (where, best ** 0.5))


main()
