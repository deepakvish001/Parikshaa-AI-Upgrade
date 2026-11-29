import sys

s, d, t = (int(v) for v in sys.stdin.read().split()[:3])
money = s
days = 1   # starts at 1, "day 1", but no day has passed yet
while money < t:
    money += d
    days += 1
print(days)
