import sys


data = sys.stdin.read().split()
morning, noon = int(data[0]), int(data[1])
rise = 0
now = morning
while now < noon:
    now += 1
    rise += 1
print("Rise: " + str(rise) + " degrees")
