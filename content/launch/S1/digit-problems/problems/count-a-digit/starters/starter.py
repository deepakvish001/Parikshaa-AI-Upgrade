import sys

data = sys.stdin.read().split()
n = int(data[0])   # the number to print is already read
d = int(data[1])   # the digit whose blocks we count is already read

# yahan likho: count how many digits of n are equal to d with a while loop; remember that 0 is written as one digit 0; print the count
