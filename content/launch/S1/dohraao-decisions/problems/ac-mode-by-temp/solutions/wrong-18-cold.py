import sys

data = sys.stdin.read().split()
t = int(data[0])
if t <= 18:                    # 18 is the first PLEASANT degree, but <= puts it in COLD
    print("COLD")
elif t <= 26:
    print("PLEASANT")
else:
    print("HOT")
