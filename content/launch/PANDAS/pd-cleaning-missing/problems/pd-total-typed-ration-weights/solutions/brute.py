import sys
import re

data = sys.stdin.read().split()
at = 1
for _ in range(int(data[0])):
    n = int(data[at])
    at += 1
    total, bad = 0.0, 0
    for x in data[at:at + n]:
        if re.fullmatch(r"-?[0-9]+(\.[0-9]+)?", x):
            total += float(x)
        else:
            bad += 1
    at += n
    print("%.2f %d" % (total, bad))
