import sys

data = sys.stdin.read().split()
n = int(data[0])   # the ticket number is already read

# yahan likho: keep a copy of n, build the reverse of n with a while loop, and print YES if the reverse equals the copy, else NO
