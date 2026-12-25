import sys


def main():
    data = sys.stdin.read().split()
    bill = []
    for i in range(int(data[0])):
        name, q = data[1 + 2 * i].lower(), int(data[2 + 2 * i])
        for row in bill:
            if row[0] == name:
                row[1] += q
                break
        else:
            bill.append([name, q])
    rows = [row for row in bill if row[1] > 0]
    print(len(rows))
    for name, total in rows:
        print(name, total)


main()
