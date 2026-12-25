import sys


def best_pay(need, pay):
    n = len(need)
    total, day = 0, 0
    while day < n:
        if day + need[day] <= n:
            total += pay[day]
            day += need[day]
        else:
            day += 1
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    need = [int(x) for x in data[1:n + 1]]
    pay = [int(x) for x in data[n + 1:]]
    print(best_pay(need, pay))


main()
