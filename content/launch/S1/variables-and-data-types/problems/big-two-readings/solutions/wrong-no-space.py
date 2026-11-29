import sys

data = sys.stdin.read().split()
start = int(data[0])
end = int(data[1])
print("Start:" + str(start))   # the space after the colon is missing
print("End:" + str(end))
