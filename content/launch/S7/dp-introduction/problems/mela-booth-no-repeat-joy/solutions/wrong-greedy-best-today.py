import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    last, total = -1, 0
    for i in range(data[0]):
        row = data[1 + 3 * i:4 + 3 * i]
        pick = max((b for b in range(3) if b != last), key=lambda b: row[b])
        total += row[pick]
        last = pick
    print(total)


main()
