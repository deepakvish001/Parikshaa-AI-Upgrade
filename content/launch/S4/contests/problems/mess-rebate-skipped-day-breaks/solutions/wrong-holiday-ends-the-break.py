import sys


def rebate_days(k, register):
    total = 0
    skipped = 0
    days = register + "E"
    for i, day in enumerate(days):
        if day == "S":  # viz: day
            skipped += 1
        elif day in "EH":
            if skipped >= k:
                total += skipped
            skipped = 0
    return total


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    register = data[2]
    print(rebate_days(k, register))


main()
