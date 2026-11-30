import sys

data = sys.stdin.read().split()
days = int(data[0])
print(days * 24 * 60)   # this is minutes: the last * 60 for seconds is missing
