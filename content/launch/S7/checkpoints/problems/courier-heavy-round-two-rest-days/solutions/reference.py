import sys


def best_pay(light, heavy):
    three, two, one = 0, 0, 0
    for i in range(len(light)):
        now = max(one + light[i], three + heavy[i])
        three, two, one = two, one, now  # viz: day
    return one


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(best_pay(data[1:n + 1], data[n + 1:]))


main()
