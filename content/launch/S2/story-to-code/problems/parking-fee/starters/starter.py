import sys


def parking_fees(enter, leave):
    # enter[i] and leave[i] are "HH:MM" strings for car i.
    # Return a list with the fee of every car, in the same order.
    n = len(enter)
    fees = [0] * n
    # TODO: your code here
    return fees


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    enter = data[1:1 + n]
    leave = data[1 + n:1 + 2 * n]
    fees = parking_fees(enter, leave)
    sys.stdout.write(" ".join(map(str, fees)) + "\n")


main()
