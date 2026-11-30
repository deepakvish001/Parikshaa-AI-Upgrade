# Starts both hands at 12 o'clock (0:00) and moves them one minute at a time, in half-degrees:
# the minute hand moves 12 and the hour hand 1 each minute, both wrapping at 720 (a full turn).
# Then it takes the smaller way round with an if. Slow and literal, but clearly right.
import sys

data = sys.stdin.read().split()
h, m = int(data[0]), int(data[1])
hour_hand = 0
minute_hand = 0
for _ in range(h * 60 + m):
    hour_hand = (hour_hand + 1) % 720
    minute_hand = (minute_hand + 12) % 720
gap = abs(hour_hand - minute_hand)
if gap > 360:
    gap = 720 - gap
print(str(gap // 2) + ("." + "5" if gap % 2 == 1 else ".0"))
