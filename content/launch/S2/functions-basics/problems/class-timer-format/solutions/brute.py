import sys

# Brute force: take away 60 minutes again and again, counting the hours.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(1, t + 1):
    m = int(data[k])
    hours = 0
    while m >= 60:
        m -= 60
        hours += 1
    if m < 10:
        out.append(str(hours) + ":0" + str(m))
    else:
        out.append(str(hours) + ":" + str(m))
print("\n".join(out))
