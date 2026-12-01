import sys

data = sys.stdin.read().split()
s, b = int(data[0]), int(data[1])   # the number of students and the seats in one bus are already read

# yahan likho: find how many buses are needed (s / b rounded up) using whole numbers, and print it
