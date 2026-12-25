import sys


data = sys.stdin.read().split()
name = data[0]   # the student's name is already read
k = int(data[1])   # the number of charts is already read  # viz: read

line = "Ma'am said: \"" + name + ", bring " + str(k) + " charts.\""  # viz: build
print(line)  # viz: show
