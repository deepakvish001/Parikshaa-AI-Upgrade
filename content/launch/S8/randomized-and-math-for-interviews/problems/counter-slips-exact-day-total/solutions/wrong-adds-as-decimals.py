import sys


def main():
    data = sys.stdin.read().split()
    total = 0.0
    for amount in data[1:]:
        total += float(amount)
    print("%.2f" % total)


main()
