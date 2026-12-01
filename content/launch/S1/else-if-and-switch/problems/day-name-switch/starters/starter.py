import sys

data = sys.stdin.read().split()
d = int(data[0])   # the day number is already read

# yahan likho: Python has no classic switch, so use an if / elif ladder: 1 is Monday ... 7 is Sunday, anything else INVALID
