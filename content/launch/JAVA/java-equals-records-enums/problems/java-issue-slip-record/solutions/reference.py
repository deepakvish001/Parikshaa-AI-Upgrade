import sys


def main():
    data = sys.stdin.read().split()
    seen = set()
    total = 0
    for i in range(int(data[0])):
        row = tuple(data[1 + 3 * i: 4 + 3 * i])
        if row in seen:
            print("copy")
            continue
        seen.add(row)
        fine = max(0, int(row[2]) - 14) * 3
        total += fine
        print(row[0], row[1], fine)
    print(total)


main()
