import sys


def build_profit(cost, earn):
    # Return a new list: box i holds the profit of day i (earn - cost, can be negative).
    n = len(cost)
    profit = [0] * n
    # TODO: your code here
    return profit


def total_profit(profit):
    # Return the sum of all profits.
    # TODO: your code here
    return 0


def best_day_index(profit):
    # Return the index of the largest profit. On a tie, the first such day.
    # TODO: your code here
    return 0


def longest_run(profit):
    # Return the length of the longest run of days in a row with profit > 0.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    cost = [int(x) for x in data[1:1 + n]]
    earn = [int(x) for x in data[1 + n:1 + 2 * n]]
    profit = build_profit(cost, earn)
    total = total_profit(profit)
    day = best_day_index(profit) + 1
    run = longest_run(profit)
    sys.stdout.write(f"{total} {day} {run}\n")


main()
