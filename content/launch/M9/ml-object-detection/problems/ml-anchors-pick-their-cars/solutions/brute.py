import sys


def match_anchors(table, cars, low, high):
    wanted = [[] for _ in table]
    for j in range(cars):
        best = 0
        for i in range(len(table)):
            if table[i][j] > table[best][j]:
                best = i
        if table[best][j] > 0:
            wanted[best].append(j)
    result = []
    for i, row in enumerate(table):
        if cars == 0:
            result.append(-1)
            continue
        if wanted[i]:
            top = max(row[j] for j in wanted[i])
            result.append(min(j for j in wanted[i] if row[j] == top))
            continue
        top = max(row)
        if top >= high:
            result.append(row.index(top))
        elif top < low:
            result.append(-1)
        else:
            result.append(-2)
    return result, [result.count(j) for j in range(cars)]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        a, g, low, high = int(data[at]), int(data[at + 1]), float(data[at + 2]), float(data[at + 3])
        at += 4
        table = []
        for _ in range(a):
            table.append([float(x) for x in data[at:at + g]])
            at += g
        result, count = match_anchors(table, g, low, high)
        print(" ".join(map(str, result)))
        print(" ".join(map(str, count)) if g else "none")


main()
