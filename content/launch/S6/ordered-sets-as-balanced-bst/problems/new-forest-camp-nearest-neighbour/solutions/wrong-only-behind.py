import sys
from bisect import bisect_left


def nearest_camps(spots):
    # Return for each camp the distance to the nearest earlier camp (-1 for the first).
    camps = []
    answers = []
    for x in spots:
        i = bisect_left(camps, x)
        best = -1
        if i == 0 and len(camps) > 0:
            best = camps[i] - x
        if i > 0 and (best < 0 or x - camps[i - 1] < best):
            best = x - camps[i - 1]
        camps.insert(i, x)  # viz: camp
        answers.append(best)
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*nearest_camps(data[1:]))


main()
