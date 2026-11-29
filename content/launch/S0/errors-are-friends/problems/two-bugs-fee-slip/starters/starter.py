import sys

data = sys.stdin.read().split()
name = data[0]        # the student's name is already read
f = int(data[1])      # the fee is already read

# this runs, but gives a Wrong Answer: find and fix the 2 bugs
print("Studnet: " + name)
print("Fee: Rs." + str(f))
