# The literal way: a list of seats; new seat k takes the judge from old seat k+1, and the last takes seat 1.
import sys

data = sys.stdin.read().split()
seats = [int(data[0]), int(data[1]), int(data[2])]
after = []
after.append(seats[1])
after.append(seats[2])
after.append(seats[0])
print(after[0], after[1], after[2])
