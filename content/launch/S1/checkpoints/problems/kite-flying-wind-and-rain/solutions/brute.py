import sys
w, low, high, rain = map(int, sys.stdin.read().split())
good = False
for speed in range(low, high + 1):
    if speed == w:
        good = True
if rain == 1:
    good = False
print("YES" if good else "NO")
