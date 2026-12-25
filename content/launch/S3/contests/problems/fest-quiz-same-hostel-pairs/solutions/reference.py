import sys


def quiz_pairs(hostel, branch):
    in_hostel = {}
    in_both = {}
    total = 0
    for h, b in zip(hostel, branch):
        total += in_hostel.get(h, 0) - in_both.get((h, b), 0)  # viz: add
        in_hostel[h] = in_hostel.get(h, 0) + 1
        in_both[(h, b)] = in_both.get((h, b), 0) + 1
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(quiz_pairs(data[1::2], data[2::2]))


main()
