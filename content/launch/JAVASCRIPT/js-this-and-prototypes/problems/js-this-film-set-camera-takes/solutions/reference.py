import sys


def main():
    data = sys.stdin.read().split("\n")
    n, q = map(int, data[0].split())
    rows = []
    for i in range(1, n + 1):
        name, left = data[i].split()
        rows.append([name, 0, int(left)])
    for line in data[n + 1:n + 1 + q]:
        p = line.split()
        row = rows[int(p[1]) - 1]
        if p[0] == "1":
            s = int(p[2])
            if s <= row[2]:
                row[1] += 1
                row[2] -= s
                print(row[1])
            else:
                print(-1)
        elif p[0] == "2":
            print(row[0], row[1], row[2])
        else:
            rows.append([p[2], row[1], row[2]])
            print(len(rows))


main()
