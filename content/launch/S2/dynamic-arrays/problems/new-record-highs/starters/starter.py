import sys


def record_days(s):
    # Return a NEW list of the days (counted from 1) whose points beat every earlier day.
    # Day 1 always counts.
    days = []
    # TODO: your code here
    return days


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = [int(t) for t in data[1:1 + n]]
    days = record_days(s)
    sys.stdout.write(str(len(days)) + "\n" + " ".join(map(str, days)) + "\n")


main()
