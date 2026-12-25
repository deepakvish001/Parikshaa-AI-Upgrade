import sys


def main():
    data = sys.stdin.read().split()
    k, days = int(data[0]), data[1]
    total = 0
    for i, ch in enumerate(days):
        if ch != "A":
            continue
        size = 1
        for step in (-1, 1):
            j = i + step
            while 0 <= j < len(days) and days[j] != "P":
                size += days[j] == "A"
                j += step
        if size >= k:
            total += 1
    print(total)


main()
