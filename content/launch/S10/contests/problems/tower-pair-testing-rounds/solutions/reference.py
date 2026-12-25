import sys


def test_rounds(n, c):
    pairs = n * (n - 1) // 2  # viz: pairs
    if pairs == 0:
        return 0
    at_once = min(c, n // 2)
    rounds = (pairs + at_once - 1) // at_once  # viz: rounds
    return rounds


def main():
    data = sys.stdin.read().split()
    answers = []
    for i in range(int(data[0])):
        answers.append(test_rounds(int(data[1 + 2 * i]), int(data[2 + 2 * i])))
    print(*answers, sep="\n")


main()
