import sys


def busiest_day(learned, gaps):
    # Return (day, reviews) for the day with the most reviews.
    days = sorted(d + g for d in learned for g in gaps)
    best_day, best, run, last = 0, 0, 0, 0
    for at, day in enumerate(days):
        run = run + 1 if day == last else 1  # viz: review
        last = day
        if run > best:
            best_day, best = day, run
    return best_day, best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(*busiest_day(data[2:2 + n], data[2 + n:]))


main()
