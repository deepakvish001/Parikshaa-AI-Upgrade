import sys

data = sys.stdin.read().split()
n = int(data[0])   # the number of stops is already read

for i in range(1, n + 1):
    a = int(data[2 * i - 1])   # people who get off at stop i (already read)
    b = int(data[2 * i])       # people who get on at stop i (already read)
    # yahan likho: update the number on board in the right order and keep the largest

# yahan likho: print the largest number of people on the bus at any moment
