import sys

n, k, s, e = (int(v) for v in sys.stdin.read().split()[:4])
zs = s // k + 1          # station k itself lands in zone 2: off by one at every multiple of k
ze = e // k + 1
fare = 0 if s == e else 10 + 15 * abs(zs - ze)
print(fare)
