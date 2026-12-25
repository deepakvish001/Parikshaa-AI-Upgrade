import sys


def main():
    data = sys.stdin.read().split()
    row = []
    for i in range(int(data[0])):
        kind, x = data[1 + 2 * i], int(data[2 + 2 * i])
        if kind == "J":
            if x in row:
                print(0)
            else:
                row.append(x)
                print(1)
        elif kind == "L":
            if x in row:
                p = row.index(x)
                row[p] = row[-1]
                row.pop()
                print(1)
            else:
                print(0)
        else:
            print(row[x % len(row)] if row else -1)


main()
