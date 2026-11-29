import sys


def total_profit(a):
    # Return the sum of the days that ended above 0.
    profit = 0
    # TODO: your code here
    return profit


def total_loss(a):
    # Return the sum of the days that ended below 0, as a positive amount.
    loss = 0
    # TODO: your code here
    return loss


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    profit = total_profit(a)
    loss = total_loss(a)
    sys.stdout.write(f"{profit} {loss} {profit - loss}\n")


main()
