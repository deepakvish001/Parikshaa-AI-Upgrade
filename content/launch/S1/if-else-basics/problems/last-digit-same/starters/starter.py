import sys

data = sys.stdin.read().split()
a, b = int(data[0]), int(data[1])   # the 2 amounts are already read (a minus sign means a loss)

# yahan likho: take the last digit of each number with abs(x) % 10; if the 2 digits are equal print SAME, else print DIFFERENT
