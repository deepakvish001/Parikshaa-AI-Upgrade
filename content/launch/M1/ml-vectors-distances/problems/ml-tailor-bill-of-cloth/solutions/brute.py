import sys


def cloth_bill(metres, rates):
    bill = 0.0
    for i in range(len(metres)):
        bill += metres[i] * rates[i]
    return bill


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        metres = [float(x) for x in data[at:at + n]]
        at += n
        rates = [float(x) for x in data[at:at + n]]
        at += n
        print("%.6f" % cloth_bill(metres, rates))


main()
