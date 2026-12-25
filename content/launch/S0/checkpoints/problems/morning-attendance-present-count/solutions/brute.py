import sys


data = sys.stdin.read().split()
total, boys, girls = int(data[0]), int(data[1]), int(data[2])
left = total
for _ in range(boys):
    left -= 1
for _ in range(girls):
    left -= 1
print("Present: " + str(left))
