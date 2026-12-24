import sys


def walk(rows, day, last):
    if day == len(rows):
        return 0
    return max(rows[day][b] + walk(rows, day + 1, b) for b in range(3) if b != last)


data = [int(x) for x in sys.stdin.read().split()]
print(walk([data[1 + 3 * i:4 + 3 * i] for i in range(data[0])], 0, -1))
