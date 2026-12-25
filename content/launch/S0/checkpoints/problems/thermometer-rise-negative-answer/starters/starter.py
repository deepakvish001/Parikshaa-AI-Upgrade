import sys


data = sys.stdin.read().split()
morning = int(data[0])   # the morning reading is already read
noon = int(data[1])   # the noon reading is already read

# this shows a wrong line: find and fix the bug
rise = morning - noon
print("Rise:", rise, "degrees")
