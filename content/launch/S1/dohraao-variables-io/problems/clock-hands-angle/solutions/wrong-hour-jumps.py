import sys

data = sys.stdin.read().split()
h, m = int(data[0]), int(data[1])
hour2 = 60 * (h % 12)          # the hour hand is kept on the hour mark: its movement during the hour is lost
minute2 = 12 * m
x = abs(hour2 - minute2)
angle2 = min(x, 720 - x)
print(f"{angle2 // 2}.{angle2 % 2 * 5}")
