import sys
from functools import reduce


def after_bonus(marks, bonus):
    return []
def passed(marks, cut):
    return []
def house_score(marks):
    return 0


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, bonus, cut = data[0], data[1], data[2]
    marks = data[3:3 + n]
    boosted = list(after_bonus(iter(marks), bonus))
    good = list(passed(iter(boosted), cut))
    print(" ".join(map(str, good)) if good else "none")
    print(house_score(iter(good)))


main()
