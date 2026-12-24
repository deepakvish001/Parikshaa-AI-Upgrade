import sys


def main():
    lines = sys.stdin.read().split("\n")
    bill = []
    gone = []
    for i in range(1, int(lines[0]) + 1):
        parts = lines[i].split()
        if parts[0] == "S":
            bill = bill + [int(parts[1])]
            gone = []
        elif parts[0] == "V" and len(bill) > 0:
            gone = gone + [bill[-1]]
            bill = bill[:-1]
        elif parts[0] == "B" and len(gone) > 0:
            bill = bill + [gone[-1]]
            gone = gone[:-1]
        total = 0
        for value in bill:
            total += value
        print(total)


main()
