import sys


def show(names):
    print(" ".join([str(len(names))] + sorted(names)))


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    mon = set(data[1:1 + m])
    tue = set(data[2 + m:])
    show(mon & tue)
    show(mon - tue)
    show(mon ^ tue)
    show(mon)
    show(tue)


main()
