import sys


def main():
    data = sys.stdin.read().split()
    row = []
    for i in range(int(data[0])):
        kind, x = data[1 + 2 * i], int(data[2 + 2 * i])
        if kind == "B":
            row.append((x, i))
            print(len([1 for fan, _ in row if fan == x]))
        elif kind == "F":
            best = -1
            for p in range(len(row)):
                if row[p][0] == x and (best < 0 or row[p][1] > row[best][1]):
                    best = p
            if best < 0:
                print(0)
            else:
                row[best] = row[-1]
                row.pop()
                print(1)
        else:
            print(row[x % len(row)][0] if row else -1)


main()
