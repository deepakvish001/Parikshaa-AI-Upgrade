import sys


def main():
    data = sys.stdin.read().split()
    bill, wrong, i = [], 0, 1
    for _ in range(int(data[0])):
        if data[i] == "+":
            bill.append((data[i + 1], int(data[i + 2])))
            i += 3
            continue
        at = len(bill) - 1
        while at >= 0 and bill[at][0] != data[i + 1]:
            at -= 1
        if at >= 0:
            del bill[at]
        else:
            wrong += 1
        i += 2
    print(sum(p for _, p in bill), len(bill), wrong)


main()
