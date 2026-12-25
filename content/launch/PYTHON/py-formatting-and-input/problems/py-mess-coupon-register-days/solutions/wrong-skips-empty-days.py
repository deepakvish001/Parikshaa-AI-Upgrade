import sys


def read_days():
    return [list(map(int, line.split())) for line in sys.stdin if line.strip()]


def main():
    days = read_days()
    everything = 0
    for day in days:
        print(len(day), sum(day))
        everything += sum(day)
    print(len(days), everything)


main()
