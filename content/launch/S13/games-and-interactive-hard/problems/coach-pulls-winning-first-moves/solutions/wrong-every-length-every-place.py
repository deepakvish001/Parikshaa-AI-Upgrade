import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    trains = data[1:]
    number = []
    for n in range(max(trains) + 1):
        reach = set()
        for cut in (3, 4):
            for a in range(n - cut + 1):
                reach.add(number[a] ^ number[n - cut - a])
        value = 0
        while value in reach:
            value += 1
        number.append(value)
    everything = 0
    for n in trains:
        everything ^= number[n]
    count = 0
    for n in trains:
        for cut in (3, 4):
            for a in range(n - cut + 1):
                if everything ^ number[n] ^ number[a] ^ number[n - cut - a] == 0:
                    count += 1
    print(count)


main()
