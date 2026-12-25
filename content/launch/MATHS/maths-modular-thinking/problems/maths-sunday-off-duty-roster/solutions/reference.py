import sys


def duty_students(n, w, days):
    # Return a list: the monitor on duty on each day, 0 on a Sunday.
    result = []
    for day in days:
        sundays = (day + w - 1) // 7
        monitor = 0
        if (day + w - 1) % 7 != 0:
            monitor = (day - sundays - 1) % n + 1
        result.append(monitor)  # viz: day
    return result


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, w, q = data[:3]
    print(*duty_students(n, w, data[3:3 + q]))


main()
