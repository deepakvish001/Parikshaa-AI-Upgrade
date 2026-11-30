import sys


def total_profit(a):
    # Add up the days that ended above 0.
    profit = 0
    for i in range(len(a)):
        if a[i] > 0:
            profit += a[i]  # viz: gain
    return profit


def total_loss(a):
    # Add up the days that ended below 0, as positive amounts: a day of -450 is a loss of 450.
    loss = 0
    for i in range(len(a)):
        if a[i] < 0:
            loss += -a[i]  # viz: lose
    return loss


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    profit = total_profit(a)
    loss = total_loss(a)
    sys.stdout.write(f"{profit} {loss} {profit - loss}\n")


main()
