import sys

data = sys.stdin.read().split()
name = data[0]          # the passenger's name is already read
train = int(data[1])    # the train number is already read
coach = data[2]         # the coach is already read

# this runs, but gives a Wrong Answer: find and fix the 3 bugs
print("DEBUG name=" + name + " train=" + str(train) + " coach=" + coach)
print("Passenger: " + name)
print("Train: " + coach)
print("Coch: " + str(train))
