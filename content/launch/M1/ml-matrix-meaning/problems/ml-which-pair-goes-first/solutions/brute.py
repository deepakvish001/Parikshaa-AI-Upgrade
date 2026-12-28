import sys


def times(X, Y):
    count = 0
    out = []
    for row in X:
        new = []
        for j in range(len(Y[0])):
            total = 0
            for k in range(len(Y)):
                total += row[k] * Y[k][j]
                count += 1
            new.append(total)
        out.append(new)
    return out, count


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        p, q, r, s = map(int, data[at:at + 4])
        at += 4
        tables = []
        for h, w in ((p, q), (q, r), (r, s)):
            table = []
            for _ in range(h):
                table.append([int(x) for x in data[at:at + w]])
                at += w
            tables.append(table)
        A, B, C = tables
        AB, one = times(A, B)
        left, two = times(AB, C)
        BC, three = times(B, C)
        right, four = times(A, BC)
        if one + two <= three + four:
            print(one + two, three + four, "AB")
            answer = left
        else:
            print(one + two, three + four, "BC")
            answer = right
        for row in answer:
            print(" ".join(map(str, row)))


main()
