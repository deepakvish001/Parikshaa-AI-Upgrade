import sys

data = sys.stdin.read().split()
name = data[0]
train = int(data[1])
coach = data[2]
print("Passenger: " + name)
print("Train: " + coach)       # half-fix: debug line and label fixed, but train and coach are still swapped
print("Coach: " + str(train))
