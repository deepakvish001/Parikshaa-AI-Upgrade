import sys


def main():
    data = sys.stdin.read().split()
    runs = int(data[0])                 # viz: read
    balls = int(data[1])
    print("Runs: " + str(runs))         # viz: first
    print("Balls: " + str(balls))       # viz: second


main()
