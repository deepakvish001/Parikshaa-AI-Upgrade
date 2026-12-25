import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m = data[0]
    rows, at = [], 1
    for _ in range(m):
        k = data[at]
        rows.append(data[at + 1:at + 1 + k])
        at += 1 + k
    spots = []
    for row in rows:
        x = 0
        for width in row[:-1]:
            x += width
            spots.append(x)
    best = m
    for spot in spots:
        cut = 0
        for row in rows:
            x = 0
            for width in row:
                x += width
                if x >= spot:
                    break
            if x != spot:
                cut += 1
        best = min(best, cut)
    print(best)


main()
