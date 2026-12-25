import sys


def main():
    data = sys.stdin.read().split()
    north = 0
    south = 0
    for i in range(int(data[0])):
        where = data[1 + 2 * i]
        plates = int(data[2 + 2 * i])
        if where == "N":
            bill = 40 * sum(1 for k in range(1, plates + 1) if k % 4)
            north += bill
        elif where == "S":
            bill = 30 * plates + 15 if plates else 0
            south += bill
        else:
            bill = 45 * plates
            north += bill
        print(bill)
    print(north, south)


main()
