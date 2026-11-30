import sys

data = sys.stdin.read().split()
a, b, c, d = int(data[0]), int(data[1]), int(data[2]), int(data[3])   # the 2 lots are already read: a rupees for b grams, c rupees for d grams

# yahan likho: compare a * d with c * b and print FIRST, SECOND or EQUAL
