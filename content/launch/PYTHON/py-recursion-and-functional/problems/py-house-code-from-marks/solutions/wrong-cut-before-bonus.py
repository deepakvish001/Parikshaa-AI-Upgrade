import sys
from functools import reduce


def after_bonus(marks, bonus):
    return map(lambda m: (min(100, m + bonus), m), marks)


def passed(marks, cut):
    return [m for m, old in marks if old >= cut]


def house_score(marks):
    return reduce(lambda score, m: (score * 3 + m) % 1000, marks, 0)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, bonus, cut = data[0], data[1], data[2]
    marks = data[3:3 + n]
    boosted = list(after_bonus(iter(marks), bonus))
    good = list(passed(iter(boosted), cut))
    print(" ".join(map(str, good)) if good else "none")
    print(house_score(iter(good)))


main()
