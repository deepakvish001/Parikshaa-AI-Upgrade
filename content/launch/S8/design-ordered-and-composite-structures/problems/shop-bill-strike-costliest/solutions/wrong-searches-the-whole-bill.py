import sys


def main():
    data = iter(sys.stdin.read().split())
    bill = []
    for _ in range(int(next(data))):
        op = next(data)
        if op == "A":
            bill.append(int(next(data)))
            print(len(bill))
        elif not bill:
            print(0)
        elif op == "U":
            print(bill.pop())
        else:
            best = max(bill)
            bill.remove(best)
            print(best)


main()
