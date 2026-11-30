import sys

data = sys.stdin.read().split()
p, c, q = int(data[0]), int(data[1]), int(data[2])   # the 2 meter readings and the rate in paise are already read

# yahan likho: find the total paise and print the bill as rupees, a dot and exactly 2 digits of paise
