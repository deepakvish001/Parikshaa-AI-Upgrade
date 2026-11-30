import sys

data = sys.stdin.read().split()
h, m = int(data[0]), int(data[1])
h12 = h % 12                 # forgets that hour 0 (and hour 12) must show as 12
if h < 12:
    part = "AM"
else:
    part = "PM"
hh = str(h12)
if h12 < 10:
    hh = "0" + hh
mm = str(m)
if m < 10:
    mm = "0" + mm
print(hh + ":" + mm + " " + part)
