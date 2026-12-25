import sys


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        n, rate, fixed = map(int, lines[at].split())
        rows = [line.split(",") for line in lines[at + 2:at + 2 + n]]
        at += 2 + n
        print("room,units,paid")
        print("room,units,paid,bill,due")
        for room, units, paid in rows:
            bill = int(units) * rate + fixed
            due = bill - int(paid)
            if due < 0:
                due = 0
            print(room, bill, due)


main()
