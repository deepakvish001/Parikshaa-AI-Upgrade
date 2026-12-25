import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    rates = []
    for i in range(data[0]):
        runs, overs, extra = data[1 + 3 * i:4 + 3 * i]
        balls = overs * 6 + extra
        rate = runs * 600 // balls if balls else 0
        print("balls", balls)
        print("runs", runs)
        print("economy", rate)
        if balls:
            rates.append((rate, i + 1))
    if rates:
        rate, who = min(rates)
        print(who, rate)
    else:
        print(0, 0)


main()
