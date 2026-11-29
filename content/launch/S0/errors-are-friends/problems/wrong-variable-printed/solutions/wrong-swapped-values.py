import sys

data = sys.stdin.read().split()
city = data[0]
pin = int(data[1])
# changed both lines instead of one: now each label has the other value
print("City: " + str(pin))
print("PIN: " + city)
