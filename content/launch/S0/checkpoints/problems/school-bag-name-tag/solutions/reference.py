import sys


data = sys.stdin.read().split()
cls = int(data[0])   # the class number is already read
sec = data[1]   # the section letter is already read
roll = int(data[2])   # the roll number is already read  # viz: read

print(str(cls) + "-" + sec + "/" + str(roll))  # viz: code
print("Class " + str(cls) + ", Section " + sec + ", Roll " + str(roll))  # viz: words
