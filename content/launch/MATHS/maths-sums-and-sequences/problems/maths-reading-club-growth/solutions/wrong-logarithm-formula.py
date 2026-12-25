import sys


def first_day(a, r, goal):
    # a join on day 1, then r times the day before. Return the first day with total >= goal.
    if r == 1:
        return (goal + a - 1) // a
    import math
    return max(1, math.ceil(math.log(goal * (r - 1) / a + 1) / math.log(r) - 1e-12))
    term = a
    total = a
    day = 1
    while total < goal:
        day += 1
        if term > (goal - total) // r:
            break
        term *= r
        total += term  # viz: add
    return day


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    days = []
    for i in range(t):
        a, r, goal = (int(x) for x in data[1 + 3 * i:4 + 3 * i])
        days.append(first_day(a, r, goal))  # viz: club
    for day in days:
        print(day)


main()
