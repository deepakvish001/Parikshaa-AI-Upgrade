import sys

data = sys.stdin.read().split()
runs = int(data[0])
balls = int(data[1])
# added a newline, but at the start of line 1 instead of at its end
print("\nRuns: " + str(runs), end="")
print("Balls: " + str(balls))
