import sys


def rebate_days(days, k):
    total = 0
    run = 0
    for ch in days + "P":
        if ch != "P":
            run += 1  # viz: away
        elif ch == "P":
            if run >= k:
                total += run  # viz: paid
            run = 0
    return total


def main():
    data = sys.stdin.read().split()
    print(rebate_days(data[1], int(data[0])))


main()
