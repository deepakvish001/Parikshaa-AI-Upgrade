import sys


def total_profit(a):
    profit = 0
    for i in range(len(a)):
        if a[i] > 0:
            profit += a[i]
    return profit


# Wrong: adds the negative days with their sign, so the loss comes out as a negative number
# and the net (profit - loss) adds the losses instead of taking them away.
def total_loss(a):
    loss = 0
    for i in range(len(a)):
        if a[i] < 0:
            loss += a[i]
    return loss


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    profit = total_profit(a)
    loss = total_loss(a)
    sys.stdout.write(f"{profit} {loss} {profit - loss}\n")


main()
