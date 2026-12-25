import sys


def main():
    data = sys.stdin.read().split()
    target = int(data[0])    # the target is already read
    scored = int(data[1])    # the runs scored are already read
    overs = int(data[2])    # the overs in the match are already read
    bowled = int(data[3])    # the balls bowled are already read
    # your code here: find both numbers and print the 2 lines


main()
