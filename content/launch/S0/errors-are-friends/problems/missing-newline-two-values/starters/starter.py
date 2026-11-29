import sys

data = sys.stdin.read().split()
runs = int(data[0])    # the runs are already read
balls = int(data[1])   # the balls are already read

# this runs, but gives a Wrong Answer: find and fix the bug
print("Runs: " + str(runs), end="")
print("Balls: " + str(balls))
