import sys

data = sys.stdin.read().split()
city = data[0]        # the city is already read
pin = int(data[1])    # the PIN code is already read

# this runs, but gives a Wrong Answer: find and fix the bug
print("City: " + city)
print("PIN: " + city)
