import sys
from collections import Counter

data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
m = int(data[1 + n])
b = [int(x) for x in data[2 + n:2 + n + m]]
ca, cb = Counter(a), Counter(b)
# BUG: only the roll numbers of the token register are checked. A roll number that is only in
# the plate register is never looked at.
bad = [x for x in ca if ca[x] != cb[x]]
print("NO " + str(min(bad)) if bad else "YES")
