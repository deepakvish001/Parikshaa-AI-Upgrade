import sys


START, PERIOD, TABLE = 213, 36, 500
number = []


def build():
    for n in range(TABLE):
        reach = set()
        for m in (n - 3, n - 4):
            for a in range(m // 2 + 1 if m >= 0 else 0):
                reach.add(number[a] ^ number[m - a])
        value = 0
        while value in reach:
            value += 1
        number.append(value)


def grundy(n):
    return number[n] if n < TABLE else number[START + (n - START) % PERIOD]


def ways(m, need):
    # how many a in 0..m have grundy(a) ^ grundy(m - a) == need
    if m < 2 * START:
        return sum(1 for a in range(m + 1) if number[a] ^ number[m - a] == need)
    left = sum(1 for a in range(START) if number[a] ^ grundy(m - a) == need)
    total = 2 * left
    room = m - 2 * START
    for j in range(min(PERIOD, room + 1)):
        if number[START + j] ^ grundy(m - START - j) == need:
            total += (room - j) // PERIOD + 1
    return total


def winning_pulls(trains):
    build()
    everything = 0
    for n in trains:
        everything ^= grundy(n)
    total = 0
    for i, n in enumerate(trains):
        need = everything ^ grundy(n)
        for cut in (3, 4):
            if n >= cut:
                total += ways(n - cut, need)  # viz: pull
    return total


def main():
    data = sys.stdin.read().split()
    k = int(data[0])
    print(winning_pulls([int(x) for x in data[1:k + 1]]))


main()
