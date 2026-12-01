import sys

data = sys.stdin.read().split()
a = int(data[0])
b = int(data[1])   # the first token a and the last token b are already read

# yahan likho: for each i from a to b (both included), reverse a copy of i with a digit loop and count i when the reverse equals i; print the count
