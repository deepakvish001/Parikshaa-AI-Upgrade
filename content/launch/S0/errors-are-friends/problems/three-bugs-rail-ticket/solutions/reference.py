import sys


def main():
    data = sys.stdin.read().split()
    name = data[0]                      # viz: read
    train = int(data[1])
    coach = data[2]
    print("Passenger: " + name)         # viz: passenger
    print("Train: " + str(train))       # viz: train
    print("Coach: " + coach)            # viz: coach


main()
