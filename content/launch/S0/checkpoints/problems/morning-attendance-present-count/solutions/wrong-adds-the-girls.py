import sys


data = sys.stdin.read().split()
total = int(data[0])   # the class list count is already read
boys = int(data[1])   # the absent boys is already read
girls = int(data[2])   # the absent girls is already read  # viz: read

present = total - (boys - girls)  # viz: count
print("Present: " + str(present))  # viz: show
