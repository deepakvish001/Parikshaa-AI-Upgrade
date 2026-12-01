import sys

data = sys.stdin.read().split()
a, b = data[0], data[1]
if a == b:
    ans = "DRAW"
elif (a == "R" and b == "S") or (a == "P" and b == "R") or (a == "P" and b == "S"):   # thinks paper beats scissors
    ans = "FIRST"
else:
    ans = "SECOND"
print(ans)
