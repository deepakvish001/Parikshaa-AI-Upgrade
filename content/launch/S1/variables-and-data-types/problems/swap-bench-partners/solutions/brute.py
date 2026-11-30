# The literal way: put both benches in a list of seats and read the list from the other end.
import sys

data = sys.stdin.read().split()
seats = [int(data[0]), int(data[1])]
after = []
after.append(seats[1])
after.append(seats[0])
print(after[0], after[1])
