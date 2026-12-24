import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    fee = data[1:]
    i, total = 0, fee[0]
    while i < len(fee) - 1:
        if i + 2 < len(fee) and fee[i + 2] <= fee[i + 1]:
            i += 2
        else:
            i += 1
        total += fee[i]
    print(total)


main()
