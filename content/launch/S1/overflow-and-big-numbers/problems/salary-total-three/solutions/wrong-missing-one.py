import sys

data = sys.stdin.read().split()
salem, hosur, trichy = int(data[0]), int(data[1]), int(data[2])
total = salem + hosur   # the third plant, trichy, is forgotten
print(total)
