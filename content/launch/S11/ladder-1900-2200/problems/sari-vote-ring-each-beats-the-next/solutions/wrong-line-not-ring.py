import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    beat = data[1:]
    row = []
    for v in range(n):
        pos = 0
        while pos < len(row) and beat[row[pos]][v] == "1":
            pos += 1
        row.insert(pos, v)
    if beat[row[-1]][row[0]] == "1":
        print(*[v + 1 for v in row])
    else:
        print(-1)


main()
