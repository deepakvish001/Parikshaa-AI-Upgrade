import sys


# Return one list of int for every line of the input.


def main():
    days = read_days()
    everything = 0
    for day in days:
        print(len(day), sum(day))
        everything += sum(day)
    print(len(days), everything)


main()
