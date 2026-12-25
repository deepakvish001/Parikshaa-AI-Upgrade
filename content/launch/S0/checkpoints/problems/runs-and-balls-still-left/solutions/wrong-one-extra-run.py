import sys


def main():
    data = sys.stdin.read().split()
    target = int(data[0])    # the target is already read
    scored = int(data[1])    # the runs scored are already read
    overs = int(data[2])    # the overs in the match are already read
    bowled = int(data[3])    # the balls bowled are already read
    runs = target - scored + 1  # viz: s1
    balls = overs * 6 - bowled  # viz: s2
    print(f"Runs needed: {runs}")  # viz: s3
    print(f"Balls left: {balls}")  # viz: s4


main()
