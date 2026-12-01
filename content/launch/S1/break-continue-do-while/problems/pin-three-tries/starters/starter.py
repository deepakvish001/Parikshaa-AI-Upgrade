import sys

data = sys.stdin.read().split()
p = int(data[0])   # the right PIN is already read; the tries are int(data[1]), int(data[2]), ... (only as many as the input has)

# yahan likho: tries = 0; do { tries++, read a try } while (it is wrong and tries < 3); after the loop print OPEN and tries if the last try is right, else BLOCKED
# (Python has no do-while: use while True, with the body first and a break at the end)
