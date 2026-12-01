import sys


def build_profit(cost, earn):
    # A new array: box i holds the profit of day i, which can be negative.
    n = len(cost)
    profit = [0] * n
    for i in range(n):
        profit[i] = earn[i] - cost[i]
    return profit


def total_profit(profit):
    total = 0
    for x in profit:
        total += x
    return total


def best_day_index(profit):
    # Move only on a strictly bigger profit, so the first of tied days stays.
    best = 0
    for i in range(1, len(profit)):
        if profit[i] > profit[best]:
            best = i
    return best


def longest_run(profit):
    # run = profit days in a row ending today. A day with profit 0 or less ends the run.
    longest = 0
    run = 0
    for i in range(len(profit)):
        if profit[i] > 0:
            run += 1
        else:
            run = 0
        longest = run if run > longest else longest  # viz: day
    return longest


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
