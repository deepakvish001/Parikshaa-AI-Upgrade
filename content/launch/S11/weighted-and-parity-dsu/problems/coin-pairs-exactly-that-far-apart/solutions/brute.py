import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, t = data[0], data[1], data[2]
    known = [{i: 0} for i in range(n)]
    pos = 3
    for _ in range(q):
        a, b, d = data[pos] - 1, data[pos + 1] - 1, data[pos + 2]
        pos += 3
        if b not in known[a]:
            left = dict(known[a])
            right = dict(known[b])
            for x, da in left.items():
                for y, db in right.items():
                    diff = -da + d + db
                    known[x][y] = diff
                    known[y][x] = -diff
        total = 0
        for x in range(n):
            for y, diff in known[x].items():
                if x < y and abs(diff) == t:
                    total += 1
        print(total)


main()
