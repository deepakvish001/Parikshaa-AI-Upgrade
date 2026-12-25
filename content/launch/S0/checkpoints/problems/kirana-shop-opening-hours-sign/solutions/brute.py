import sys


data = sys.stdin.read().split()
a, b = int(data[0]), int(data[1])
hours = len(range(a, b))
print("Open: {}:00 to {}:00".format(a, b))
print("Hours: {}".format(hours))
