import sys


def read_days():
    days = []
    for line in sys.stdin:
        if not line.strip():
            break
        days.append(list(map(int, line.split())))
    return days


def main():
    days = read_days()
    everything = 0
    for day in days:
        print(len(day), sum(day))
        everything += sum(day)
    print(len(days), everything)


main()
