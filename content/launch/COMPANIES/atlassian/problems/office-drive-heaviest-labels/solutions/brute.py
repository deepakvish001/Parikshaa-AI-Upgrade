import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    records = [data[2 + 3 * i:5 + 3 * i] for i in range(n)]
    total = 0
    table = []
    for i in range(n):
        key, size, tags = records[i]
        replaced = False
        for j in range(i + 1, n):
            if records[j][0] == key:
                replaced = True
                break
        if replaced or int(size) == 0:
            continue
        total += int(size)
        if tags == "-":
            continue
        for tag in tags.split(","):
            for row in table:
                if row[2] == tag:
                    row[0] -= int(size)
                    row[1] += 1
                    break
            else:
                table.append([-int(size), 1, tag])
    print(total)
    for row in sorted(table)[:k]:
        print(row[2], -row[0])


main()
