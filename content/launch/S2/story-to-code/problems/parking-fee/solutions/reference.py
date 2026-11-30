import sys


def minutes_of(t):
    # "HH:MM" -> minutes after midnight: 09:50 is 9 * 60 + 50 = 590.
    return int(t[0:2]) * 60 + int(t[3:5])


def fee_for(stay):
    # 20 covers the first hour, even a stay of 0 minutes.
    if stay <= 60:
        return 20
    extra = stay - 60
    halves = (extra + 29) // 30  # every started half hour counts
    return 20 + 10 * halves


def parking_fees(enter, leave):
    n = len(enter)
    fees = [0] * n
    for i in range(n):
        stay = minutes_of(leave[i]) - minutes_of(enter[i])
        fees[i] = fee_for(stay)  # viz: fee
    return fees


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    enter = data[1:1 + n]
    leave = data[1 + n:1 + 2 * n]
    fees = parking_fees(enter, leave)
    sys.stdout.write(" ".join(map(str, fees)) + "\n")


main()
